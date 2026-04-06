import EventTypeController from "./event-type.controller";
import EventType from "./event-type.model";
import EventTypeService from "./event-type.service";

const eventTypeService=new EventTypeService(EventType);
const eventTypeController=new EventTypeController(eventTypeService);

export {
    eventTypeController,
    eventTypeService
}