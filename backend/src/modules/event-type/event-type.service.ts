import CustomError from "../../errors";
import EventType from "./event-type.model";
import { IEventType } from "./event-type.type";

class EventTypeService {
  private eventTypeModel: typeof EventType;
  constructor(eventTypeModel: typeof EventType) {
    this.eventTypeModel = eventTypeModel;
  }
  async createHoliday(data: IEventType): Promise<IEventType> {
    const holiday = await this.eventTypeModel.create(data);
    return holiday.toJSON() as EventType;
  }
  async deleteHoliday(id: number): Promise<IEventType | null> {
    const record = await this.eventTypeModel.findOne({
      where: { id },
    });
    if (record?.canChange === false) {
      throw new CustomError("Cannot delete this event type!");
    }
    await this.eventTypeModel.destroy({ where: { id } });
    return record;
  }
  async getDetails(): Promise<IEventType[]> {
    const eventtypes = await this.eventTypeModel.findAll();
    return eventtypes.map((event) => event.toJSON() as IEventType);
  }
}

export default EventTypeService;
