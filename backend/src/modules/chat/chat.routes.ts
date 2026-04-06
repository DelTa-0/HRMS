import { Router } from "express";
import { authMiddleware } from "../../middleware/auth";
import { chatUserController } from ".";

const chatUserRouter = Router();
chatUserRouter.get(
  "/token",
  authMiddleware.auth,
  chatUserController.getChatToken,
);

export default chatUserRouter;
