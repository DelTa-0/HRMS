import { Router } from "express";
import { eventTypeController } from ".";

const eventTypeRouter = Router();

eventTypeRouter.post(
  "/add",
  eventTypeController.createEventType.bind(eventTypeController)
);

eventTypeRouter.get(
  "/get-events",
  eventTypeController.getEventType.bind(eventTypeController)
);

eventTypeRouter.delete(
  "/delete/:id",
  eventTypeController.deleteEventType.bind(eventTypeController)
);
export default eventTypeRouter;
