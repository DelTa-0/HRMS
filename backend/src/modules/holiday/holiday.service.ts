import { DATEONLY, Model } from "sequelize";
import Holiday from "./holiday.model";
import { IHoliday } from "./holiday.type";
import CustomError from "../../errors";
import EventType from "../event-type/event-type.model";

class HolidayService {
  private holidayModel: typeof Holiday;
  constructor(holidayModel: typeof Holiday) {
    this.holidayModel = holidayModel;
  }
  async createHoliday(data: IHoliday): Promise<IHoliday> {
    const holidayExist = await this.holidayModel.findOne({
      where: {
        holidayDate: data.holidayDate,
      },
      include: [
        {
          model: EventType,
          attributes: ["canChange"],
        },
      ],
    });
    if (holidayExist) {
      throw new CustomError("Holiday already exist for date!", 422);
    } else {
      const holiday = await this.holidayModel.create(data);
      return holiday.toJSON() as IHoliday;
    }
  }
  async deleteHoliday(id: number) {
    const record = await this.holidayModel.findOne({
      where: { id: id },
      include: [
        {
          model: EventType,
          attributes: ["canChange"],
        },
      ],
    });
    if (record?.eventType.canChange === false) {
      throw new CustomError("Cannot delete this holiday!", 422);
    }
    await this.holidayModel.destroy({ where: { id: id } });
    return record;
  }
  async getDetails(): Promise<IHoliday[]> {
    const holidays = await this.holidayModel.findAll({
      include: [
        {
          model: EventType,
          attributes: ["name", "color", "canChange"],
        },
      ],
    });
    return holidays.map((holiday) => holiday.toJSON() as IHoliday);
  }
}

export default HolidayService;
