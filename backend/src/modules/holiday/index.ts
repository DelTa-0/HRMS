import HolidayController from "./holiday.controller";
import Holiday from "./holiday.model";
import HolidayService from "./holiday.service";

const holidayService = new HolidayService(Holiday);
const holidayController = new HolidayController(holidayService);

export { holidayController, holidayService };
