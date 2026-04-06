import { Router } from "express";
import { userController } from ".";
import { authMiddleware } from "../../middleware/auth/index";
import { userRegisterSchema } from "./user.validation";
import { validateData } from "../../middleware/validation/validation.middleware";
import hasRole from "../../middleware/auth/authorization.middleware";
import { EUserRole } from "./user.type";
import upload from "../../config/multer.config";
import { attendanceWindowGuard } from "../../middleware/attendence.middleware";

const userRouter = Router();
userRouter.post(
  "/",
  upload.fields([
    { name: "citizenshipImage" },
    { name: "nationalIdImage" },
    { name: "transcriptImage" },
  ]),
  validateData(userRegisterSchema),
  // authMiddleware.auth,
  // hasRole([EUserRole.HR,EUserRole.SUPER_ADMIN]),
  userController.createUser.bind(userController),
);
userRouter.post(
  "/change-password",
  userController.changePassword.bind(userController),
);
userRouter.post(
  "/change-password/otp",
  userController.checkOTP.bind(userController),
);
userRouter.post(
  "/change-password/new-password",
  userController.changePasswordNewPassword.bind(userController),
);

userRouter.get(
  "/info",
  // authMiddleware.auth,
  // hasRole([EUserRole.SUPER_ADMIN]),
  userController.getAllUserWithAttendenceDetail.bind(userController),
);
userRouter.get(
  "/",
  // authMiddleware.auth,
  // hasRole([EUserRole.SUPER_ADMIN]),
  userController.getAllUser.bind(userController),
);
userRouter.get(
  "/profile",
  authMiddleware.auth,
  userController.getProfile.bind(userController),
);

// checking for error here-----------------------
userRouter.get(
  "/:id",
  authMiddleware.auth,
  // hasRole([EUserRole.SUPER_ADMIN]),
  userController.getDetailById.bind(userController),
);
userRouter.delete(
  "/:id",
  // authMiddleware.auth,
  // hasRole([EUserRole.SUPER_ADMIN]),
  userController.deleteUser.bind(userController),
);
userRouter.put(
  "/:id",
  // authMiddleware.auth,
  // hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  upload.fields([
    { name: "citizenship_image" },
    { name: "national_id_image" },
    { name: "transcript_image" },
  ]),
  userController.updateUser.bind(userController),
);

userRouter.get(
  "/:id/update",
  authMiddleware.auth,
  userController.getDetailById.bind(userController),
);
userRouter.post(
  "/attendence",
  authMiddleware.auth,
  attendanceWindowGuard,
  hasRole([EUserRole.HR, EUserRole.SUPER_ADMIN]),
  userController.createAttendence.bind(userController),
);

export default userRouter;
