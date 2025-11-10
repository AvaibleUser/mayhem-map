import { alertController } from "@/controllers/alert.controller";
import {
  authenticated,
  form,
  id,
  json,
  rolesAllowed,
} from "@/routes/middleware";
import { addAlert } from "@/types/alert.model";
import { addImage, App } from "@/types/util.model";
import { Hono } from "hono";

export const alertsApi = new Hono<App>().basePath(
  "/disasters/:disasterId/alerts"
);

alertsApi.get("/", id({ disasterId: "oid" }), async (c) => {
  const { disasterId } = c.req.valid("param");
  const alerts = await alertController.findAll(disasterId);
  return c.json(alerts);
});

alertsApi.get(
  "/:alertId",
  id({ disasterId: "oid", alertId: "oid" }),
  async (c) => {
    const { disasterId, alertId } = c.req.valid("param");
    const alerts = await alertController.find(disasterId, alertId);
    return c.json(alerts);
  }
);

alertsApi.post("/", id({ disasterId: "oid" }), json(addAlert), async (c) => {
  const { disasterId } = c.req.valid("param");
  const alert = c.req.valid("json");
  const newAlert = await alertController.add(disasterId, alert);
  return c.json(newAlert, 201);
});

alertsApi.put(
  "/:alertId",
  id({ disasterId: "oid", alertId: "oid" }),
  json(addAlert),
  async (c) => {
    const { disasterId, alertId } = c.req.valid("param");
    const alert = c.req.valid("json");
    const newAlert = await alertController.update(disasterId, alertId, alert);
    return c.json(newAlert);
  }
);

alertsApi.patch(
  "/:alertId/verify",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id({ disasterId: "oid", alertId: "oid" }),
  async (c) => {
    const { disasterId, alertId } = c.req.valid("param");
    const newAlert = await alertController.verify(disasterId, alertId);
    return c.json(newAlert);
  }
);

alertsApi.patch(
  "/:alertId/media",
  id({ disasterId: "oid", alertId: "oid" }),
  form(addImage),
  async (c) => {
    const { disasterId, alertId } = c.req.valid("param");
    const media = c.req.valid("form");
    const newAlert = await alertController.addImage(disasterId, alertId, media);
    return c.json(newAlert);
  }
);

alertsApi.delete(
  "/:alertId",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id({ disasterId: "oid", alertId: "oid" }),
  async (c) => {
    const { disasterId, alertId } = c.req.valid("param");
    await alertController.remove(disasterId, alertId);
    return c.body(null, 204);
  }
);
