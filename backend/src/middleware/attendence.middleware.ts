import { Request, Response, NextFunction } from "express";
import { isAttendanceWindowOpen } from "../utils/attendenceTime";

export function attendanceWindowGuard(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!isAttendanceWindowOpen()) {
    return res.status(403).json({
      message: "Attendance can only be marked between 08:00 AM and 10:00 AM",
    });
  }
  next();
}
