import Calander from "../calander/calander.model";
import Holiday from "../holiday/holiday.model";
import LeaveDetails from "../leave/leave.model";
import User from "../users/user.model";
import AttendenceController from "./attendence.controller";
import Attendence from "./attendence.model";
import AttendenceService from "./attendence.service";

const attendenceService = new AttendenceService(
  Attendence,
  User,
  Holiday,
  Calander,
  LeaveDetails,
);

const attendenceController = new AttendenceController(attendenceService);

export { attendenceController, attendenceService };
