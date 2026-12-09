export type IChatUser = {
  id?: number;
  hrmsUserId: number;
  tinodeUid: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type IChatUserCreationAttributes = Omit<
  IChatUser,
  "id" | "createdAt" | "updatedAt" | "userId"
>;

export interface IChatTokenResponse {
  token: string;
  expires: string;
  tinodeUid: string;
  wsUrl: string;
  apiKey: string;
}

export interface IChatUserService {
  createTinodeUser(hrmsUserId: number, email: string, displayName?: string): Promise<unknown>;
  getTinodeToken(hrmsUserId: number): Promise<IChatTokenResponse>;
}
