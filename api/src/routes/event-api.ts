import { eventController } from "@/controllers/event.controller";
import { id, json } from "@/routes/middleware";
import { addEvent } from "@/types/event.model";
import { App } from "@/types/util.model";
import { Hono } from "hono";

export const eventsApi = new Hono<App>().basePath(
  "/disasters/:disasterId/events"
);

eventsApi.get("/", id({ disasterId: "oid" }), async (c) => {
  const { disasterId } = c.req.valid("param");
  const events = await eventController.findAll(disasterId);
  return c.json(events);
});

eventsApi.get(
  "/:eventId",
  id({ disasterId: "oid", eventId: "oid" }),
  async (c) => {
    const { disasterId, eventId } = c.req.valid("param");
    const events = await eventController.find(disasterId, eventId);
    return c.json(events);
  }
);

eventsApi.post("/", id({ disasterId: "oid" }), json(addEvent), async (c) => {
  // const user = c.get("jwtPayload").sub;
  const user = "68f8624745a7d6b0581e2cae";
  const { disasterId } = c.req.valid("param");
  const event = c.req.valid("json");
  const newEvent = await eventController.add(disasterId, event, user);
  return c.json(newEvent, 201);
});

eventsApi.put(
  "/:eventId",
  id({ disasterId: "oid", eventId: "oid" }),
  json(addEvent),
  async (c) => {
    const { disasterId, eventId } = c.req.valid("param");
    const event = c.req.valid("json");
    const newEvent = await eventController.update(disasterId, eventId, event);
    return c.json(newEvent);
  }
);

eventsApi.delete(
  "/:eventId",
  id({ disasterId: "oid", eventId: "oid" }),
  async (c) => {
    const { disasterId, eventId } = c.req.valid("param");
    await eventController.remove(disasterId, eventId);
    return c.body(null, 204);
  }
);
