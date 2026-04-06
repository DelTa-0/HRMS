export type IEventType = {
  id: number;
  name: string;
  color: string;
  canChange: boolean;
};
export type IEventTypeCreationAttributes = Omit<
  IEventType,
  "id" | "createdAt" | "updatedAt"
>;

export interface IEventService {
  createHoliday(data: IEventType): Promise<IEventType>;
  deleteHoliday(id: number): Promise<IEventType | null>;
  getDetails(): Promise<IEventType[]>;
}
