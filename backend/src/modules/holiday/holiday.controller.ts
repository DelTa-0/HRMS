import BaseController from "../base/controller.base";
import { Request, Response } from "express";
import { IHolidayService } from "./holiday.type";
import { DATEONLY } from "sequelize";

class HolidayController extends BaseController {
  private holidayService: IHolidayService;
  constructor(holidayService: IHolidayService) {
    super();
    this.holidayService = holidayService;
  }
  createHoliday = async (req: Request, res: Response) => {
    const data = req.body;
    const date = new Date(data.holidayDate);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    data.year = year;
    data.month = month;
    data.day = day;
    const holiday = await this.holidayService.createHoliday(data);
    this.sendReponse(res, 200, "Holiday created", holiday);
  };
  getDetails = async (req: Request, res: Response) => {
    console.log("herre in controller");
    const details = await this.holidayService.getDetails();
    this.sendReponse(res, 200, "All holiday details", details);
  };
  deleteHoliday = async (req: Request, res: Response) => {
    const id = req.params.id;
    const deleted = await this.holidayService.deleteHoliday(id);
    this.sendReponse(res, 200, "Deleted Holiday", deleted);
  };
}

export default HolidayController;
