import { Router } from "express";
import { announcementController } from ".";
import { authMiddleware } from "../../middleware/auth";

const announcementRouter = Router();

announcementRouter.post(
  "/create",
  authMiddleware.auth,
  announcementController.createAnnouncement,
);
announcementRouter.get(
  "/",
  authMiddleware.auth,
  announcementController.getAnnouncements,
);
announcementRouter.get(
  "/all",
  authMiddleware.auth,
  announcementController.getAnnouncementsAll,
);
announcementRouter.delete(
  "/delete/:id",
  authMiddleware.auth,
  announcementController.deleteAnnouncement,
);

export default announcementRouter;
