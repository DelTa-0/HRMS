import makePdf from "../../utils/pdfMaker";
import BaseController from "../base/controller.base";
import { IAttendenceService } from "./attendence.type";
import { Request, Response } from "express";
class AttendenceController extends BaseController {
  private attendenceService: IAttendenceService;
  constructor(attendenceService: IAttendenceService) {
    super();
    this.attendenceService = attendenceService;
  }
  // async markUserPresent(req:Request,res:Response){
  //   const userId=Number(req.params.userId);
  //   await this.attendenceService.markPresent(userId)
  //   this.sendReponse(res,200,"Marked present");
  // }
  // async markUserAbsent(req:Request,res:Response){
  //   const userId=Number(req.params.userId);
  //   await this.attendenceService.markAbsent(userId)
  //   this.sendReponse(res,200,"Marked absent");

  // }
  async createAttendence(req: Request, res: Response) {
    const employee = req.params.employeeID;
    const data = req.body;
    const updated = await this.attendenceService.createAttendence(
      employee,
      data,
    );
    this.sendReponse(res, 200, "Employee attendence created", updated);
  }
  async getAttendenceDetail(req: Request, res: Response) {
    const date = req.query.date;
    const currentDate = date ? new Date(date as string) : new Date();
    const getData =
      await this.attendenceService.getAttendenceDetailForDay(currentDate);
    this.sendReponse(res, 200, "All attendence detail for day", getData);
  }

  async updateAttendenceDetail(req: Request, res: Response) {
    const userId = req.params.employeeID;
    const data = req.body;
    data.userId = userId;
    data.verified = true;
    const updatedAttendence =
      await this.attendenceService.updateAttendence(data);
    this.sendReponse(
      res,
      200,
      "Attendence updated successfully",
      updatedAttendence,
    );
  }
  async getDetailByDateRange(req: Request, res: Response) {
    const { start_date, end_date, page, limit } = req.query;
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 25;
    const skip = (pageNumber - 1) * limitNumber;

    if (!start_date || !end_date) {
      return this.sendReponse(
        res,
        400,
        "Start and end query parameters are required",
      );
    }
    const startRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (
      !startRegex.test(start_date as string) ||
      !startRegex.test(end_date as string)
    ) {
      return this.sendReponse(res, 400, "Invalid date format. Use YYYY-MM-DD");
    }

    if (start_date > end_date) {
      return this.sendReponse(
        res,
        400,
        "Start date must be before or equal to end date",
      );
    }

    const startDateStr = start_date as string;
    const endDateStr = end_date as string;

    try {
      const details = await this.attendenceService.getReportDateRange(
        startDateStr,
        endDateStr,
        limitNumber,
        skip,
      );
      this.sendReponse(res, 200, "All attendance list", details);
    } catch (error: unknown) {
      console.error(error);
      this.sendReponse(res, 500, "Server error");
    }
  }

  async getDetailByDateRangeCount(req: Request, res: Response) {
    const { start_date, end_date } = req.query;
    console.log(start_date, end_date, "start,end");
    if (!start_date || !end_date) {
      return this.sendReponse(
        res,
        400,
        "Start and end query parameters are required",
      );
    }
    const startDate = new Date(`${start_date}T00:00:00.000Z`);
    const endDate = new Date(`${end_date}T23:59:59.999Z`);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return this.sendReponse(res, 400, "Invalid date format. Use YYYY-MM-DD");
    }

    if (startDate > endDate) {
      return this.sendReponse(
        res,
        400,
        "Start date must be before or equal to end date",
      );
    }
    const count = await this.attendenceService.getReportDateRangeCount(
      startDate,
      endDate,
    );
    // makePdf(res, details);
    res.send({ count });
  }
  async getDetailByDateRangeReport(req: Request, res: Response) {
    const { start_date, end_date } = req.query;
    console.log(start_date, end_date, "start,end");
    if (!start_date || !end_date) {
      return this.sendReponse(
        res,
        400,
        "Start and end query parameters are required",
      );
    }
    const startDate = new Date(`${start_date}T00:00:00.000Z`);
    const endDate = new Date(`${end_date}T23:59:59.999Z`);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return this.sendReponse(res, 400, "Invalid date format. Use YYYY-MM-DD");
    }

    if (startDate > endDate) {
      return this.sendReponse(
        res,
        400,
        "Start date must be before or equal to end date",
      );
    }
    const details = await this.attendenceService.getReportDateRange(
      startDate,
      endDate,
    );
    makePdf(res, details);
    // this.sendReponse(res, 200, "All attendence list", details);
  }
  async getDetailById(req: Request, res: Response) {
    const { start, end } = req.query;
    const userId = Number(req.params.userId);
    if (!start || !end) {
      return this.sendReponse(
        res,
        400,
        "Start and end query parameters are required",
      );
    }
    const startDate = new Date(`${start}T00:00:00.000Z`);
    const endDate = new Date(`${end}T23:59:59.999Z`);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      return this.sendReponse(res, 400, "Invalid date format. Use YYYY-MM-DD");
    }

    if (startDate > endDate) {
      return this.sendReponse(
        res,
        400,
        "Start date must be before or equal to end date",
      );
    }

    const details = await this.attendenceService.getAttendenceDetailById(
      userId,
      startDate,
      endDate,
    );
    // makePdf(res, details);
    this.sendReponse(res, 200, "All attendence for id:", details);
  }
  async getDetailToday(req: Request, res: Response) {
    const dateString =
      (req.query.attendence_date as string) ||
      new Date().toISOString().split("T")[0];
    const date = new Date(dateString);
    const details = await this.attendenceService.getDetailToday(date);
    this.sendReponse(res, 200, "Attendence details for today:", details);
  }
  async getDetailTodayById(req: Request, res: Response) {
    const userId = Number(req.params.userId);
    const date = new Date();
    const details = await this.attendenceService.getDetailTodayById(
      userId,
      date,
    );
    this.sendReponse(res, 200, "Attendence details for today:", details);
  }

  async createAttendenceForDay(req: Request, res: Response) {
    if (!req.query.attendence_date) {
      return this.sendReponse(res, 400, "Attendence_date query is required");
    }
    const attendence_date = new Date(req.query.attendence_date as string);
    if (isNaN(attendence_date.getTime())) {
      return this.sendReponse(res, 400, "Invalid attendence_date");
    }
    const data = req.body.details;
    console.log(attendence_date, data, "checking data in backend");
    const details = await this.attendenceService.createAttendenceForDay(
      data,
      attendence_date,
    );
    this.sendReponse(res, 200, "Attendence done", details);
  }

  async getDetailForLeaveCheck(req: Request, res: Response) {
    const dateString =
      (req.query.attendence_date as string) ||
      new Date().toISOString().split("T")[0];
    const date = new Date(dateString);
    const details =
      await this.attendenceService.getAttendenceDetailForDay(date);
    this.sendReponse(res, 200, "Attendence details for today:", details);
  }
}

export default AttendenceController;
