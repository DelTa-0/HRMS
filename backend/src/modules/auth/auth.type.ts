import { Response } from "express";
import { EUserRole } from "../users/user.type";
export interface IAuthService {
  login(res: Response, email: string, password: string): Promise<void>;
}


export type IHr = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  createdAt?: Date;
  updatedAt?: Date;
  role: EUserRole;

};