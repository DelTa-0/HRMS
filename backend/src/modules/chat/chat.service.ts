import axios from "axios";
import ChatUser from "./chat.model";
import { TINODE_CONFIG } from "../../config/tinode.config";

class ChatService {
  private chatUserModel: typeof ChatUser;
  constructor(chatUserModel: typeof ChatUser) {
    this.chatUserModel = chatUserModel;
  }

  async createTinodeUser(hrmsUserId: number, email: string) {
    const res = await axios.post(
      `${TINODE_CONFIG.TINODE_URL}/v0/usr`,
      {
        username: email,
        password: "tempPassword123",
      },
      {
        headers: {
          Authorization: `Bearer ${TINODE_CONFIG.ADMIN_TOKEN}`,
        },
      },
    );

    const tinodeUid = res.data.uid;

    return this.chatUserModel.create({
      hrmsUserId,
      tinodeUid,
    });
  }

  async getTinodeToken(hrmsUserId: number) {
    const chatUser = await this.chatUserModel.findOne({
      where: { hrmsUserId },
    });

    if (!chatUser) {
      throw new Error("Chat user not found");
    }

    const token = await axios.post(
      `${TINODE_CONFIG.TINODE_URL}/v0/auth/token`,
      {
        username: chatUser.getDataValue("tinodeUid"),
      },
      {
        headers: {
          Authorization: `Bearer ${TINODE_CONFIG.ADMIN_TOKEN}`,
        },
      },
    );

    return token.data;
  }
}

export default ChatService;
