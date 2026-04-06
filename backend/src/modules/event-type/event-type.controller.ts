import BaseController from "../base/controller.base";
import { IEventService } from "./event-type.type";
import { Request, Response } from "express";
class EventTypeController extends BaseController {
  private eventTypeService: IEventService;
  constructor(eventTypeService: IEventService) {
    super();
    this.eventTypeService = eventTypeService;
  }
  createEventType = async (req: Request, res: Response) => {
    const data = req.body;
    const eventDetail = await this.eventTypeService.createHoliday(data);
    this.sendReponse(res, 200, "Created event type:", eventDetail);
  };
  getEventType = async (req: Request, res: Response) => {
    const eventDetail = await this.eventTypeService.getDetails();
    this.sendReponse(res, 200, "Created event type:", eventDetail);
  };
  deleteEventType = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const eventDetail = await this.eventTypeService.deleteHoliday(id);
    this.sendReponse(res, 200, "Deleted event type:", eventDetail);
  };
}

export default EventTypeController;
