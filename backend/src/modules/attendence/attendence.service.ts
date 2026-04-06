import CustomError from "../../errors";
import User from "../users/user.model";
import Attendence from "./attendence.model";
import { EAttendence, EPresent, IAttendence } from "./attendence.type";
import Calander from "../calander/calander.model";
import Holiday from "../holiday/holiday.model";
import { Op } from "sequelize";
import getStartAndEnd from "../../helpers/date.helper";
import { DATEONLY } from "@sequelize/core/lib/abstract-dialect/data-types";
import { th } from "zod/v4/locales";
import { EUserRole } from "../users/user.type";
import LeaveDetails from "../leave/leave.model";
import { ELeaveStatus } from "../leave/leave.type";

class AttendenceService {
  private attendenceModel: typeof Attendence;
  private userModel: typeof User;
  private holidayModel: typeof Holiday;
  private calanderModel: typeof Calander;
  private leaveDetailModel: typeof LeaveDetails;
  constructor(
    attendenceModel: typeof Attendence,
    userModel: typeof User,
    holidayModel: typeof Holiday,
    calanderModel: typeof Calander,
    leaveDetailModel: typeof LeaveDetails,
  ) {
    this.attendenceModel = attendenceModel;
    this.userModel = userModel;
    this.holidayModel = holidayModel;
    this.calanderModel = calanderModel;
    this.leaveDetailModel = leaveDetailModel;
  }
  // async markPresent(userId:number):Promise<IAttendence>{
  //   const date=new Date();
  //   const todayAttendence = await this.attendenceModel.findOne({
  //     where: { attendenceDate:date , userId: userId },
  //   });
  //   if (todayAttendence) {
  //     throw new CustomError("Attendence already done for day", 400);
  //   }
  //   const user=await this.attendenceModel.create({
  //     userId,
  //     presence: EAttendence.PRESENT,
  //     description: "",
  //     verified: true,
  //     presence_type: EPresent.OFFICE,
  //     attendenceDate: date,
  //   })
  //   return user
  // }
  // async markAbsent(userId:number):Promise<IAttendence>{
  //   const date=new Date();
  //   const todayAttendence = await this.attendenceModel.findOne({
  //     where: { attendenceDate:date , userId: userId },
  //   });
  //   if (todayAttendence) {
  //     throw new CustomError("Attendence already done for day", 400);
  //   }
  //   const user=await this.attendenceModel.create({
  //     userId,
  //     presence: EAttendence.ABSENT,
  //     description: "",
  //     verified: true,
  //     presence_type: EPresent.LEAVE,
  //     attendenceDate: date,
  //   })
  //   return user
  // }
  async createAttendence(
    employeeId: string,
    data: IAttendence,
  ): Promise<IAttendence> {
    if (!data.attendenceDate) {
      throw new CustomError("Attendence date is required", 400);
    }
    await this.checkHoliday(data.attendenceDate);
    data.userId = Number(employeeId);
    const today = await this.calanderModel.findOne({
      where: { date_id: String(data.attendenceDate) },
    });
    if (today?.is_weekend == true) {
      throw new CustomError("Weekend! Cannot create attendence");
    }
    const todayAttendence = await this.attendenceModel.findOne({
      where: { attendenceDate: data.attendenceDate, userId: data.userId },
    });
    if (todayAttendence) {
      throw new CustomError("Attendence already done for day", 400);
    }
    const attendence = await this.attendenceModel.create(data);
    return attendence;
  }
  async getAttendenceDetailForDay(currentDate: Date): Promise<IAttendence[]> {
    const detail = await this.attendenceModel.findAll({
      where: { attendenceDate: currentDate },
      include: [
        {
          model: User,
          attributes: ["firstName", "companyEmail"],
        },
      ],
    });
    return detail;
  }
  async getAttendenceDetailById(
    userId: number,
    start: Date,
    end: Date,
  ): Promise<IAttendence[]> {
    console.log(userId, start, end, "checking data for user");
    const detail = await this.attendenceModel.findAll({
      where: {
        attendenceDate: {
          [Op.between]: [start, end],
        },
        userId: userId,
      },
      include: [
        {
          model: User,
          attributes: ["firstName", "lastName"],
        },
      ],
    });
    return detail;
  }
  async updateAttendence(data: IAttendence): Promise<IAttendence | null> {
    if (!data.attendenceDate) {
      throw new CustomError("Attendence date is compulsory!");
    }
    await this.checkHoliday(data.attendenceDate);
    await this.attendenceModel.update(data, {
      where: { userId: data.userId, attendenceDate: data.attendenceDate },
    });
    const updatedAttendence = await this.attendenceModel.findOne({
      where: { userId: data.userId },
    });
    return updatedAttendence;
  }
  async getReportDateRange(
    start: string,
    end: string,
    limitNumber: number,
    skip: number,
  ): Promise<IAttendence[]> {
    const details = await this.attendenceModel.findAll({
      where: {
        attendenceDate: {
          [Op.between]: [start, end],
        },
      },
      include: [
        {
          model: User,
          attributes: ["firstName", "lastName"],
        },
      ],
      limit: limitNumber,
      offset: skip,
      order: [["attendenceDate", "ASC"]],
    });
    return details;
  }
  async getReportDateRangeCount(start: Date, end: Date): Promise<number> {
    const details = await this.attendenceModel.count({
      where: {
        attendenceDate: {
          [Op.between]: [start, end],
        },
      },
    });
    return details;
  }
  async getReportMonthlyForUser(
    userId: number,
    startDate: Date,
    endDate: Date,
  ): Promise<IAttendence[]> {
    console.log(userId, startDate, endDate, "check data service");
    const details = await this.attendenceModel.findAll({
      where: {
        attendenceDate: {
          [Op.between]: [startDate, endDate],
        },
        userId: userId,
      },
      include: [
        {
          model: User,
          attributes: ["firstName", "lastName"],
        },
      ],
      order: [["attendenceDate", "ASC"]],
    });
    return details;
  }
  async getDetailToday(date: Date): Promise<IAttendence[]> {
    const details = await this.attendenceModel.findAll({
      where: {
        attendenceDate: date,
      },
      include: [
        {
          model: User,
          attributes: ["firstName", "role", "companyEmail"],
        },
      ],
    });
    return details;
  }
  async getDetailTodayById(
    userId: number,
    date: Date,
  ): Promise<IAttendence | null> {
    const detail = await this.attendenceModel.findOne({
      where: { attendenceDate: date, userId: userId },
    });
    return detail;
  }
  async createAttendenceForDay(data: IAttendence[], attendence_date: Date) {
    await this.checkHoliday(attendence_date);

    for (const attendence of data) {
      attendence.attendenceDate = attendence_date;

      if (attendence.presence == null) {
        attendence.leaveDetailId = undefined;
        continue;
      }

      if (attendence.presence === EAttendence.LEAVE) {
        attendence.leaveDetailId = attendence.userId;
      }
      await this.attendenceModel.upsert({
        userId: attendence.userId,
        attendenceDate: attendence.attendenceDate,
        presence: attendence.presence,
        presenceType: attendence.presenceType,
        leaveDetailId: attendence.leaveDetailId,
        description: attendence.description,
      });
    }
  }

  async checkHoliday(date: Date) {
    const holiday = await this.holidayModel.findOne({
      where: { holidayDate: date },
    });
    if (holiday) {
      throw new CustomError(
        `Cannot create attendence on holiday! (${holiday.description || "Holiday"})`,
        400,
      );
    }
    return;
  }
}

export default AttendenceService;
