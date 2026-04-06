import { EUserRole } from "../modules/users/user.type";

export interface IJWTHelper {
  verifyToken(token: string): IJWTPayload;
  createToken(payload: IJWTPayload): string;
  decodeToken(token: string): IJWTPayload;
}

export interface IPasswordHelper {
  bcryptEncryption(password: string): Promise<string>;
  bcryptCompare(password: string, hashedPassword: string): Promise<boolean>;
}

export interface IJWTPayload {
  id: number;
  email: string;
  role: EUserRole;
}
