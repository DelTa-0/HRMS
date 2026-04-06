export enum ELeaveStatus {
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  PENDING = "PENDING",
  CANCELLED = "CANCELLED",
}

export type ILeaveDetail = {
  id?: number;
  userId: number;
  approverId: number;
  startDate: string;
  endDate: string;
  leaveReason: string;
  leaveStatus: ELeaveStatus;
};

export type ILeaveDetailCreationAttributes = Omit<
  ILeaveDetail,
  "id" | "createdAt" | "updatedAt" | "userId"
>;

export interface ILeaveDetailService {
  createLeaveDetail(data: ILeaveDetail): Promise<ILeaveDetail>;
  getLeaveDetail(limit: number, skip: number): Promise<ILeaveDetail[]>;
  getLeaveDetailById(userId: number): Promise<ILeaveDetail[] | null>;
  getLeaveDetailCount(): Promise<number>;
  updateLeaveDetail(data: ILeaveDetail): Promise<ILeaveDetail | null>;
  getDetailByIdWithLeaveDate(
    id: number,
    date: Date
  ): Promise<ILeaveDetail | null>;
}
