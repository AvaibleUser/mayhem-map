import { eventController } from "@/controllers/event.controller";
import {
  authenticated,
  form,
  id,
  json,
  rolesAllowed,
} from "@/routes/middleware";
import { addEvent } from "@/types/event.model";
import { addImage, App } from "@/types/util.model";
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

eventsApi.post(
  "/",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id({ disasterId: "oid" }),
  json(addEvent),
  async (c) => {
    const { sub: user } = c.get("jwtPayload");
    const { disasterId } = c.req.valid("param");
    const event = c.req.valid("json");
    const newEvent = await eventController.add(disasterId, event, user);
    return c.json(newEvent, 201);
  }
);

eventsApi.put(
  "/:eventId",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id({ disasterId: "oid", eventId: "oid" }),
  json(addEvent),
  async (c) => {
    const { disasterId, eventId } = c.req.valid("param");
    const event = c.req.valid("json");
    const newEvent = await eventController.update(disasterId, eventId, event);
    return c.json(newEvent);
  }
);

eventsApi.patch(
  "/:eventId/images",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id({ disasterId: "oid", eventId: "oid" }),
  form(addImage),
  async (c) => {
    const { disasterId, eventId } = c.req.valid("param");
    const image = c.req.valid("form");
    const newEvent = await eventController.addImage(disasterId, eventId, image);
    return c.json(newEvent);
  }
);

eventsApi.delete(
  "/:eventId/images/:index",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id({ disasterId: "oid", eventId: "oid", index: "number" }),
  async (c) => {
    const { disasterId, eventId, index } = c.req.valid("param");
    const newEvent = await eventController.removeImage(
      disasterId,
      eventId,
      index
    );
    return c.json(newEvent);
  }
);

eventsApi.delete(
  "/:eventId",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id({ disasterId: "oid", eventId: "oid" }),
  async (c) => {
    const { disasterId, eventId } = c.req.valid("param");
    await eventController.remove(disasterId, eventId);
    return c.body(null, 204);
  }
);
