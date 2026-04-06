import { Op, where } from "sequelize";
import Announcements from "./announcement.model";
import { IAnnouncement } from "./announcement.type";

class AnnouncementService {
  private announcementModel: typeof Announcements;
  constructor(announcementModel: typeof Announcements) {
    this.announcementModel = announcementModel;
  }
  async createAnnouncement(data: IAnnouncement): Promise<IAnnouncement> {
    const detail = await this.announcementModel.create(data);
    return detail;
  }
  async getAnnouncements(): Promise<IAnnouncement[]> {
    const details = await this.announcementModel.findAll({
      where: {
        endDate: {
          [Op.gte]: new Date(),
        },
      },
    });
    return details;
  }
  async getAnnouncementsAll(): Promise<IAnnouncement[]> {
    const details = await this.announcementModel.findAll();
    return details;
  }
  async deleteAnnouncement(id: string) {
    return await this.announcementModel.destroy({ where: { id } });
  }
}

export default AnnouncementService;
