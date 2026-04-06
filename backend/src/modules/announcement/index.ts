import AnnouncementController from "./announcement.controller";
import Announcements from "./announcement.model";
import AnnouncementService from "./announcement.service";


const announcementService=new AnnouncementService(Announcements);
const announcementController=new AnnouncementController(announcementService);

export {
    announcementController,announcementService
}