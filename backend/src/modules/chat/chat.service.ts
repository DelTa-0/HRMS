import crypto from "crypto";
import ChatUser from "./chat.model";
import User from "../users/user.model";
import { TINODE_CONFIG } from "../../config/tinode.config";
import { IChatTokenResponse } from "./chat.type";

/**
 * Talks to Tinode over its WebSocket client protocol (Tinode has no admin REST API).
 * Each HRMS user maps to a Tinode "basic" account:
 *   login    = hrms<userId>
 *   password = HMAC-SHA256(TINODE_PASSWORD_SECRET, userId)
 * so nothing secret is stored, and the backend can always log in on the user's
 * behalf to hand out a short-lived Tinode auth token.
 */

type TinodeCtrl = {
  id?: string;
  code: number;
  text: string;
  params?: Record<string, any>;
};

class TinodeSession {
  private ws: WebSocket;
  private nextId = 1;
  private pending = new Map<
    string,
    { resolve: (c: TinodeCtrl) => void; reject: (e: Error) => void }
  >();
  private opened: Promise<void>;

  constructor() {
    const url = `${TINODE_CONFIG.WS_URL}?apikey=${encodeURIComponent(TINODE_CONFIG.API_KEY)}`;
    this.ws = new WebSocket(url);
    this.opened = new Promise((resolve, reject) => {
      this.ws.onopen = () => resolve();
      this.ws.onerror = () =>
        reject(new Error(`Cannot connect to Tinode at ${TINODE_CONFIG.WS_URL}`));
    });
    this.ws.onmessage = (event) => {
      let msg: any;
      try {
        msg = JSON.parse(String(event.data));
      } catch {
        return;
      }
      const ctrl: TinodeCtrl | undefined = msg.ctrl;
      if (!ctrl?.id) return;
      const waiter = this.pending.get(ctrl.id);
      if (waiter) {
        this.pending.delete(ctrl.id);
        waiter.resolve(ctrl);
      }
    };
    this.ws.onclose = () => {
      for (const waiter of this.pending.values()) {
        waiter.reject(new Error("Tinode connection closed"));
      }
      this.pending.clear();
    };
  }

  /** Sends {<type>: {...body, id}} and resolves with the matching ctrl reply. */
  async send(type: string, body: Record<string, any>): Promise<TinodeCtrl> {
    await this.opened;
    const id = String(this.nextId++);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Tinode '${type}' request timed out`));
      }, TINODE_CONFIG.REQUEST_TIMEOUT_MS);
      this.pending.set(id, {
        resolve: (c) => {
          clearTimeout(timer);
          resolve(c);
        },
        reject: (e) => {
          clearTimeout(timer);
          reject(e);
        },
      });
      this.ws.send(JSON.stringify({ [type]: { id, ...body } }));
    });
  }

  close() {
    this.ws.close();
  }
}

async function withTinode<T>(fn: (s: TinodeSession) => Promise<T>): Promise<T> {
  const session = new TinodeSession();
  try {
    const hi = await session.send("hi", { ver: "0.25", ua: "hrms-backend/1.0" });
    if (hi.code >= 300) throw new Error(`Tinode handshake failed: ${hi.text}`);
    return await fn(session);
  } finally {
    session.close();
  }
}

class ChatService {
  private chatUserModel: typeof ChatUser;
  constructor(chatUserModel: typeof ChatUser) {
    this.chatUserModel = chatUserModel;
  }

  private credentials(hrmsUserId: number) {
    if (!TINODE_CONFIG.PASSWORD_SECRET) {
      throw new Error("TINODE_PASSWORD_SECRET is not set");
    }
    const login = `hrms${hrmsUserId}`;
    const password = crypto
      .createHmac("sha256", TINODE_CONFIG.PASSWORD_SECRET)
      .update(String(hrmsUserId))
      .digest("base64url");
    const secret = Buffer.from(`${login}:${password}`).toString("base64");
    return { login, secret };
  }

  /** Creates the Tinode account for an HRMS user (idempotent) and records the mapping. */
  async createTinodeUser(hrmsUserId: number, email: string, displayName?: string) {
    const existing = await this.chatUserModel.findOne({ where: { hrmsUserId } });
    if (existing) return existing;

    const { secret } = this.credentials(hrmsUserId);
    const tinodeUid = await withTinode(async (s) => {
      const acc = await s.send("acc", {
        user: "new",
        scheme: "basic",
        secret,
        login: false,
        desc: { public: { fn: displayName || email } },
      });
      if (acc.code < 300) return acc.params?.user as string;
      // 409: account already exists in Tinode (e.g. DB row was lost); recover its uid.
      if (acc.code === 409) {
        const login = await s.send("login", { scheme: "basic", secret });
        if (login.code < 300) return login.params?.user as string;
        throw new Error(`Tinode login failed: ${login.code} ${login.text}`);
      }
      throw new Error(`Tinode account creation failed: ${acc.code} ${acc.text}`);
    });

    return this.chatUserModel.create({ hrmsUserId, tinodeUid });
  }

  /** Logs in to Tinode as the user and returns a token the frontend can use with the Tinode SDK. */
  async getTinodeToken(hrmsUserId: number): Promise<IChatTokenResponse> {
    let chatUser = await this.chatUserModel.findOne({ where: { hrmsUserId } });
    if (!chatUser) {
      // Users created before chat was set up (or while Tinode was down) get an account lazily.
      const user = await User.findByPk(hrmsUserId);
      if (!user) throw new Error("User not found");
      const name = [user.firstName, user.lastName].filter(Boolean).join(" ");
      chatUser = await this.createTinodeUser(hrmsUserId, user.companyEmail, name);
    }

    const { secret } = this.credentials(hrmsUserId);
    let login = await withTinode((s) => s.send("login", { scheme: "basic", secret }));
    if (login.code === 401) {
      // The mapping exists but Tinode doesn't know the account (e.g. the chat volume
      // was reset). Recreate it and point the mapping at the new uid.
      await chatUser.destroy();
      const user = await User.findByPk(hrmsUserId);
      if (!user) throw new Error("User not found");
      const name = [user.firstName, user.lastName].filter(Boolean).join(" ");
      chatUser = await this.createTinodeUser(hrmsUserId, user.companyEmail, name);
      login = await withTinode((s) => s.send("login", { scheme: "basic", secret }));
    }
    if (login.code >= 300) {
      throw new Error(`Tinode login failed: ${login.code} ${login.text}`);
    }

    return {
      token: login.params?.token,
      expires: login.params?.expires,
      tinodeUid: login.params?.user ?? chatUser.getDataValue("tinodeUid"),
      wsUrl: TINODE_CONFIG.WS_URL,
      apiKey: TINODE_CONFIG.API_KEY,
    };
  }
}

export default ChatService;
