import { Router } from "express";
import { attendenceController } from ".";
import { attendanceWindowGuard } from "../../middleware/attendence.middleware";
import { EUserRole } from "../users/user.type";
import hasRole from "../../middleware/auth/authorization.middleware";
import { authMiddleware } from "../../middleware/auth";
const attendenceRouter = Router();

attendenceRouter.post(
  "/create-user/:employeeID",
  // authMiddleware.auth,
  // hasRole([EUserRole.HR,EUserRole.SUPER_ADMIN]),
  // attendanceWindowGuard,
  attendenceController.createAttendence.bind(attendenceController),
);

attendenceRouter.put(
  "/update/:employeeID",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  attendenceController.updateAttendenceDetail.bind(attendenceController),
);
attendenceRouter.get(
  "/report",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  attendenceController.getDetailByDateRange.bind(attendenceController),
);
attendenceRouter.get(
  "/report/count",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  attendenceController.getDetailByDateRangeCount.bind(attendenceController),
);
attendenceRouter.get(
  "/download/report",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  attendenceController.getDetailByDateRangeReport.bind(attendenceController),
);
attendenceRouter.get(
  "/",
  authMiddleware.auth,
  hasRole([EUserRole.HR]),
  attendenceController.getAttendenceDetail.bind(attendenceController),
);

attendenceRouter.get(
  "/report/:userId",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  attendenceController.getDetailById.bind(attendenceController),
);
// attendenceRouter.post('/mark-present/:userId',
//   authMiddleware.auth,
//   hasRole([EUserRole.SUPER_ADMIN,EUserRole.HR]),
//   attendenceController.markUserPresent.bind(attendenceController)
// )
// attendenceRouter.post('/mark-absent/:userId',
//   authMiddleware.auth,
//   hasRole([EUserRole.SUPER_ADMIN,EUserRole.HR]),
//   attendenceController.markUserAbsent.bind(attendenceController)
// )

attendenceRouter.get(
  "/detail-date",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  attendenceController.getDetailToday.bind(attendenceController),
);

attendenceRouter.get(
  "/detail-date/:userId",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  attendenceController.getDetailTodayById.bind(attendenceController),
);

attendenceRouter.post(
  "/create-attendence",
  // authMiddleware.auth,
  // hasRole([EUserRole.HR,EUserRole.SUPER_ADMIN]),
  attendenceController.createAttendenceForDay.bind(attendenceController),
);

export default attendenceRouter;
