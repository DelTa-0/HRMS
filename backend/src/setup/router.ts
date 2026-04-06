import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import userRouter from "../modules/users/user.router";
import authRouter from "../modules/auth/auth.router";
import attendenceRouter from "../modules/attendence/attendence.route";
import holidayRouter from "../modules/holiday/holiday.route";
import { authMiddleware } from "../middleware/auth";
import { authController } from "../modules/auth";
import leaveDetailRouter from "../modules/leave/leave.route";
import eventTypeRouter from "../modules/event-type/event-type.route";
import announcementRouter from "../modules/announcement/announcement.route";
import chatUserRouter from "../modules/chat/chat.routes";

const router = Router();

router.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(200).send({
    data: [],
    message: "Router is working",
  });
});
router.get(
  "/get-me",
  authMiddleware.auth,
  authController.getMe.bind(authController),
);

router.use("/users", userRouter);
router.use("/login", authRouter);
router.use("/attendence", attendenceRouter);
router.use("/holiday", holidayRouter);
router.use("/event", eventTypeRouter);
router.use("/leave-detail", leaveDetailRouter);
router.use("/announcement", announcementRouter);
router.use("/chat", chatUserRouter);

export default router;
