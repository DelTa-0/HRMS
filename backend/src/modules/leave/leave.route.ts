import { Router } from "express";
import { authController } from "../auth";
import { authMiddleware } from "../../middleware/auth";
import hasRole from "../../middleware/auth/authorization.middleware";
import { EUserRole } from "../users/user.type";
import { leaveController } from ".";

const leaveDetailRouter = Router();

leaveDetailRouter.post(
  "/create",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  leaveController.createLeaveDetail
);
leaveDetailRouter.get(
  "/info",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  leaveController.getLeaveDetails
);
leaveDetailRouter.get(
  "/count",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  leaveController.getLeaveDetailsCount
);
leaveDetailRouter.get(
  "/:id",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  leaveController.getLeaveDetailsForDate
);
leaveDetailRouter.get(
  "/detail/:id",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  leaveController.getLeaveDetailsByUser
);
leaveDetailRouter.put(
  "/update/:id",
  authMiddleware.auth,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  leaveController.updateLeaveDetail
);

export default leaveDetailRouter;
