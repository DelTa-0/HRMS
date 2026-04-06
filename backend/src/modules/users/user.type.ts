import { IAttendence } from "../attendence/attendence.type";
import { BankAccount } from "../back-account/bank.model";
import { IBankDetail } from "../back-account/bank.type";
import { ContactPerson } from "../contact-person/contact-person.model";
import { IContactPerson } from "../contact-person/contact-person.type";
import { ILeaveDetail } from "../leave/leave.type";
import User from "./user.model";

export type IUser = {
  id: number;
  employeeId: string;
  password: string;
  firstName: string;
  lastName: string;
  permanentAddress: string;
  temporaryAddress: string;
  countryCode: number;
  personalPhoneNumber: string;
  enrollDate: Date;
  personalEmail: string;
  companyEmail: string;
  dateOfBirth: string;
  citizenshipNumber: string;
  nationalId: string;
  workType: EWork;
  citizenshipImage: string;
  nationalIdImage: string;
  transcriptImage: string;
  courseCompletionYear: string;
  universityName: string;
  collegeName: string;
  courseName: string;
  status: EStatus;
  leaveBalance?: number;
  bankAccounts: IBankDetail[];
  contactPersons: IContactPerson[];
  leaveDetails: ILeaveDetail[];
  attendences: IAttendence[];
  createdAt?: Date;
  updatedAt?: Date;
  role: EUserRole;
  verified: boolean;
  otpVerified: boolean;
  verificationToken: string | null;
};
export type IMail = {
  recipient: string;
  subject: string;
  message: string;
};
export type INewPassword = {
  oldPassword: string;
  newPassword: string;
};
export enum EUserRole {
  USER = "user",
  HR = "hr",
  SUPER_ADMIN = "super_admin",
}
export enum EStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

export enum EWork {
  ONSITE = "ONSITE",
  HYBRID = "HYBRID",
  REMOTE = "REMOTE",
}
export type IUserCreationAttributes = Omit<
  IUser,
  "id" | "createdAt" | "updatedAt" | "user"
>;

export interface IUserService {
  getUserByEmail(email: string): Promise<User | null>;
  createUser(
    data: IUser,
    bankDetail: IBankDetail,
    contactDetail: IContactPerson,
  ): Promise<User>;
  getAllUserWithAttendenceDetail(date: string): Promise<User[]>;
  getAllUser(): Promise<User[]>;
  deleteUser(id: string): Promise<number>;
  updateUser(
    id: string,
    data: IUser,
    bankDetail: IBankDetail,
    contactDetail: IContactPerson,
  ): Promise<User>;
  getUserProfile(userId: string): Promise<User | null>;
  getUserById(id: number): Promise<User | null>;
  createAttendence(data: IAttendence): Promise<IAttendence | null>;
  handleData(data: any, fileData: any): Promise<any>;
  handleUpdateData(data: any, fileData: any): Promise<any>;
  handleChangePasswordEmail(data: string): Promise<any>;
  handleOTP(otp: string, companyEmail: string): Promise<any>;
  handleNewPassword(data: INewPassword, companyEmail: string): Promise<any>;
  // updateAvatar(
  //   userId: number,
  //   filePath: string,
  //   orignalName: string,
  // ): Promise<User>;
}
