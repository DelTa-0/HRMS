import { INTEGER } from "@sequelize/core/lib/abstract-dialect/data-types";
import { IEventType } from "../event-type/event-type.type";

export type IHoliday = {
  id:number;
  holidayDate: Date;
  year: INTEGER;
  month: INTEGER;
  day: INTEGER;
  title: string;
  description: string;
  eventTypeId: number;
  eventType: IEventType;
  createdAt?: Date;
  updatedAt?: Date;
};
export type IHolidayCreationAttributes = Omit<
  IHoliday,
  "id" | "createdAt" | "updatedAt"
>;

export interface IHolidayService {
  createHoliday(data: IHoliday): Promise<IHoliday>;
  deleteHoliday(id: number): any;
  getDetails(): Promise<IHoliday[]>;
}
