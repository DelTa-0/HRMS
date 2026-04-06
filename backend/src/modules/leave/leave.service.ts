import { Op } from "sequelize";
import CustomError from "../../errors";
import User from "../users/user.model";
import LeaveDetails from "./leave.model";
import { ELeaveStatus, ILeaveDetail } from "./leave.type";
import Attendence from "../attendence/attendence.model";
import { EAttendence, EPresent } from "../attendence/attendence.type";

class LeaveDetailService {
  private leaveDetailModel: typeof LeaveDetails;
  private attendenceModel: typeof Attendence;
  private userModel: typeof User;
  constructor(
    leaveDetailModel: typeof LeaveDetails,
    attendenceModel: typeof Attendence,
    userModel: typeof User,
  ) {
    this.leaveDetailModel = leaveDetailModel;
    this.attendenceModel = attendenceModel;
    this.userModel = userModel;
  }
  async createLeaveDetail(data: ILeaveDetail): Promise<ILeaveDetail> {
    const existingLeave = await this.checkLeaveDetailDate(
      data.userId,
      data.startDate,
      data.endDate,
    );

    if (existingLeave) {
      throw new CustomError("Already existing leave for the day!", 400);
    }
    const userData = await this.userModel.findOne({
      where: { id: data.userId },
    });
    const leaveBalance = userData!.leaveBalance;
    const balance =
      Math.ceil(
        (new Date(data.endDate).getTime() -
          new Date(data.startDate).getTime()) /
          (1000 * 60 * 60 * 24),
      ) + 1;
    console.log(balance, "checking balance");
    const currentBalance = leaveBalance;
    if (
      data.leaveStatus === ELeaveStatus.APPROVED ||
      data.leaveStatus === ELeaveStatus.PENDING
    ) {
      if (currentBalance <= 0) {
        throw new CustomError("Cannot create! Leave balance is over!", 400);
      }
      userData!.leaveBalance = currentBalance - balance;
    } else {
      userData!.leaveBalance = currentBalance;
    }

    console.log(userData?.leaveBalance, "checking leave balance");
    await this.userModel.update(
      { leaveBalance: userData?.leaveBalance },
      {
        where: {
          id: data.userId,
        },
        fields: ["leaveBalance"],
      },
    );
    return await this.leaveDetailModel.create(data);
  }

  async getLeaveDetail(limit: number, skip: number): Promise<ILeaveDetail[]> {
    return await this.leaveDetailModel.findAll({
      include: {
        model: User,
        attributes: ["firstName", "companyEmail"],
      },
      limit: limit,
      offset: skip,
    });
  }
  async getLeaveDetailById(userId: number): Promise<ILeaveDetail[] | null> {
    return this.leaveDetailModel.findAll({
      where: { userId: userId },
      include: {
        model: User,
        attributes: ["firstName", "companyEmail"],
      },
    });
  }
  async getLeaveDetailCount(): Promise<number> {
    return await this.leaveDetailModel.count();
  }
  async updateLeaveDetail(data: ILeaveDetail): Promise<ILeaveDetail | null> {
    const leaveDetail = await this.getDetailByIdWithLeaveDate(
      data.userId,
      data.startDate as unknown as Date,
    );
    console.log(leaveDetail, "checking leave detail in leave service");
    const userData = await this.userModel.findOne({
      where: { id: data.userId },
    });
    const balance = leaveDetail
      ? Math.ceil(
          (new Date(data.endDate).getTime() -
            new Date(data.startDate).getTime()) /
            (1000 * 60 * 60 * 24),
        ) + 1
      : 0;
    console.log(balance, "checking upate from leave service");
    if (!userData?.leaveBalance || userData.leaveBalance <= 0) {
      if (data.leaveStatus === ELeaveStatus.APPROVED) {
        throw new CustomError(
          `Cannot update!Leave balance is over! Balance ${userData?.leaveBalance}`,
          400,
        );
      }
    }
    const currentBalance = userData?.leaveBalance ?? 0;
    if (data.leaveStatus === ELeaveStatus.APPROVED) {
      if (leaveDetail?.leaveStatus == ELeaveStatus.APPROVED) {
        throw new CustomError("Cannot update leave detail! Already updated");
      }
      userData!.leaveBalance = currentBalance - balance;
      console.log("approved and balance reduced", userData!.leaveBalance);
    } else {
      if (
        data.leaveStatus === ELeaveStatus.REJECTED ||
        data.leaveStatus === ELeaveStatus.CANCELLED
      ) {
        if (
          leaveDetail?.leaveStatus == ELeaveStatus.REJECTED ||
          leaveDetail?.leaveStatus == ELeaveStatus.CANCELLED
        ) {
          throw new CustomError("Cannot update leave detail! Already updated");
        }
        if (userData) {
          userData.leaveBalance = currentBalance + balance;
        }
      }
    }
    await this.userModel.update(
      { leaveBalance: userData?.leaveBalance },
      {
        where: {
          id: data.userId,
        },
        fields: ["leaveBalance"],
      },
    );
    await this.leaveDetailModel.update(data, {
      where: { userId: data.userId, startDate: data.startDate },
    });
    const dataAfterUpdate = await this.getDetailById(data.userId);
    return dataAfterUpdate;
  }
  async getDetailById(id: number): Promise<ILeaveDetail | null> {
    const detailForId = await this.leaveDetailModel.findOne({
      where: {
        userId: id,
      },
      order: [["createdAt", "DESC"]],
    });
    return detailForId;
  }
  async getDetailByIdWithLeaveDate(
    id: number,
    date: Date,
  ): Promise<ILeaveDetail | null> {
    const detailForId = await this.leaveDetailModel.findOne({
      where: {
        userId: id,
        startDate: date,
      },
      order: [["createdAt", "DESC"]],
    });
    return detailForId;
  }
  async checkLeaveDetailDate(
    id: number,
    startDate: string,
    endDate: string,
  ): Promise<ILeaveDetail | null> {
    const detailForId = await this.leaveDetailModel.findOne({
      where: {
        userId: id,
        [Op.and]: [
          { startDate: { [Op.lte]: endDate } },
          { endDate: { [Op.gte]: startDate } },
        ],
      },
    });
    return detailForId;
  }
}

export default LeaveDetailService;
