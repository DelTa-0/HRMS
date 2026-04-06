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
}

export interface IChatUserService {
  createTinodeUser(hrmsUserId: number, email: string): any;
  getTinodeToken(hrmsUserId: number): any;
}
