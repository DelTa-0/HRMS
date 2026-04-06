import { Router } from "express";
const router = Router();

import { authController } from ".";
import { userLoginSchema } from "../users/user.validation";
import { validateData } from "../../middleware/validation/validation.middleware";
import { authMiddleware } from "../../middleware/auth";

router.post(
  "/",
  // validateData(userLoginSchema),
  authController.login.bind(authController),
);
router.post("/hr", authController.login.bind(authController));

router.get("/verify-email", authController.verifyEmail.bind(authController));



export default router;
