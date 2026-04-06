export type IAnnouncement = {
  id?: number;
  approverId: number;
  startDate: string;
  endDate: string;
  message: string;
};

export type IAnnouncementCreationAttributes = Omit<
  IAnnouncement,
  "id" | "createdAt" | "updatedAt" | "userId"
>;

export interface IAnnouncementService {
  createAnnouncement(data: IAnnouncement): Promise<IAnnouncement>;
  getAnnouncements(): Promise<IAnnouncement[]>;
  getAnnouncementsAll(): Promise<IAnnouncement[]>;
  deleteAnnouncement(id: string): any;
}
