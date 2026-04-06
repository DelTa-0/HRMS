import BaseController from "../base/controller.base";
import { ILeaveDetailService } from "./leave.type";
import { Request, Response } from "express";

class LeaveDetailsController extends BaseController {
  private leaveDetailService: ILeaveDetailService;
  constructor(leaveDetailService: ILeaveDetailService) {
    super();
    this.leaveDetailService = leaveDetailService;
  }
  createLeaveDetail = async (req: Request, res: Response) => {
    const leaveDetailData = req.body;
    const approverId = req.payload.id;
    leaveDetailData.approverId = approverId;
    const createdLeaveDetail =
      await this.leaveDetailService.createLeaveDetail(leaveDetailData);
    this.sendReponse(
      res,
      200,
      "Created leave detail successfully!",
      createdLeaveDetail
    );
  };
  getLeaveDetails = async (req: Request, res: Response) => {
    const { page, limit } = req.query;
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    console.log(page, limit, "checkin gpage and limit");
    const skip = (pageNumber - 1) * limitNumber;
    const leaveDetails = await this.leaveDetailService.getLeaveDetail(
      limitNumber,
      skip
    );
    this.sendReponse(res, 200, "All leave details", leaveDetails);
  };
  getLeaveDetailsByUser = async (req: Request, res: Response) => {
    const userId = Number(req.params.id);
    const leaveDetails =
      await this.leaveDetailService.getLeaveDetailById(userId);
    this.sendReponse(res, 200, "All leave details", leaveDetails);
  };
  getLeaveDetailsCount = async (req: Request, res: Response) => {
    const leaveDetailCount =
      await this.leaveDetailService.getLeaveDetailCount();
    res.send({ leaveDetailCount });
  };
  getLeaveDetailsForDate = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const start_date = req.query.start_date as unknown as Date;
    console.log(start_date, "checking leave date in leave controller");
    const leaveDetails =
      await this.leaveDetailService.getDetailByIdWithLeaveDate(id, start_date);
    this.sendReponse(res, 200, "All leave details", leaveDetails);
  };
  updateLeaveDetail = async (req: Request, res: Response) => {
    const approverId = req.payload.id;
    const id = req.params.id;
    const { start_date, end_date } = req.query;
    const startDate = String(start_date);
    const endDate = String(end_date);
    const data = req.body;
    data.userId = id;
    data.startDate = startDate;
    data.endDate = endDate;
    data.approverId = approverId;
    console.log(data, "checking data for update here in leave controller");
    const updatedLeaveDetail =
      await this.leaveDetailService.updateLeaveDetail(data);
    this.sendReponse(res, 200, "Updated leave detail", updatedLeaveDetail);
  };
}

export default LeaveDetailsController;
