import BaseController from "../base/controller.base";
import { Request, Response } from "express";
import { IAnnouncementService } from "./announcement.type";

class AnnouncementController extends BaseController {
  private announcementService: IAnnouncementService;
  constructor(announcementService: IAnnouncementService) {
    super();
    this.announcementService = announcementService;
  }
  createAnnouncement = async (req: Request, res: Response) => {
    const data = req.body;
    const user = req.payload;
    console.log(user, "checking data");
    data.approverId = user.id;
    const announcement =
      await this.announcementService.createAnnouncement(data);
    this.sendReponse(
      res,
      200,
      "Announcement created successfully",
      announcement,
    );
  };
  getAnnouncements = async (req: Request, res: Response) => {
    const announcements = await this.announcementService.getAnnouncements();
    this.sendReponse(
      res,
      200,
      "Announcements",
      announcements,
    );
  };
  getAnnouncementsAll = async (req: Request, res: Response) => {
    const announcements = await this.announcementService.getAnnouncementsAll();
    this.sendReponse(
      res,
      200,
      "Announcements",
      announcements,
    );
  };
  deleteAnnouncement = async (req: Request, res: Response) => {
    const id = req.params.id;
    const announcement = await this.announcementService.deleteAnnouncement(id);
    this.sendReponse(res, 200, "Deleted Announcement!", announcement);
  };
}

export default AnnouncementController;
