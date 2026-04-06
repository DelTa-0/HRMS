import { Router } from "express";
import { holidayController } from ".";

const holidayRouter = Router();

holidayRouter.post(
  "/add",
  holidayController.createHoliday.bind(holidayController)
);

holidayRouter.get(
  "/get-holiday",
  holidayController.getDetails.bind(holidayController)
);

holidayRouter.delete(
  "/delete/:id",
  holidayController.deleteHoliday.bind(holidayController)
);

export default holidayRouter;
