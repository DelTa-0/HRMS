import { DATEONLY } from "@sequelize/core/lib/abstract-dialect/data-types";
import { IUser } from "../users/user.type";

export type IAttendence = {
  id?: number;
  createdAt?: Date;
  updatedAt?: Date;
  presence: EAttendence;
  description: string;
  presenceType: EPresent;
  attendenceDate?: Date;
  userId?: number;
  user?: IUser;
  leaveDetailId?: number;
};

export enum EAttendence {
  PRESENT = "present",
  ABSENT = "absent",
  LEAVE = "leave",
}
export enum EPresent {
  ONLINE = "online",
  OFFICE = "office",
  LEAVE = "leave",
}
export type IAttendenceCreationAttributes = Omit<
  IAttendence,
  "id" | "createdAt" | "updatedAt"
>;

export interface IAttendenceService {
  createAttendence(employee: string, data: IAttendence): Promise<IAttendence>;
  getAttendenceDetailForDay(currentDate: Date): Promise<IAttendence[]>;
  updateAttendence(data: IAttendence): Promise<IAttendence | null>;
  getReportDateRange(start: string, end: string,limitNumber:number,skip:number): Promise<IAttendence[]>;
  getReportDateRangeCount(start: Date, end: Date): Promise<number>
  getAttendenceDetailById(userId: number,start: Date, end: Date): Promise<IAttendence[]>
  getReportMonthlyForUser(
    userId: number,
    startDate: Date,
    endDate: Date
  ): Promise<IAttendence[]>;
  // markPresent(userId:number):Promise<IAttendence>;
  // markAbsent(userId:number):Promise<IAttendence>;
  getDetailToday(date: Date): Promise<IAttendence[]>;
  getDetailTodayById(userId: number, date: Date): Promise<IAttendence | null>;
  createAttendenceForDay(data: IAttendence[], attendence_date: Date): any;
}
