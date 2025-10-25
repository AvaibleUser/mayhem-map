import { disasterController } from "@/controllers/disaster.controller";
import { id, json, query } from "@/routes/middleware";
import {
  addAffectedPeople,
  addDisaster,
  addLocation,
  filter as disasterFilter,
} from "@/types/disaster.model";
import { App } from "@/types/util.model";
import { Hono } from "hono";

export const disasterApi = new Hono<App>().basePath("/disasters");

disasterApi.get("/", query(disasterFilter), async (c) => {
  const filter = c.req.valid("query");
  const disasters = await disasterController.findAll(filter);
  return c.json(disasters);
});

disasterApi.get("/:id", id(), async (c) => {
  const { id } = c.req.valid("param");
  const disaster = await disasterController.find(id);
  return c.json(disaster);
});

disasterApi.post("/", json(addDisaster), async (c) => {
  // const user = c.get("jwtPayload").sub;
  const user = "68f8624745a7d6b0581e2cae";
  const disaster = c.req.valid("json");
  const newDisaster = await disasterController.add(disaster, user);
  return c.json(newDisaster, 201);
});

disasterApi.put("/:id", id(), json(addDisaster), async (c) => {
  const { id } = c.req.valid("param");
  const disaster = c.req.valid("json");
  const newDisaster = await disasterController.update(id, disaster);
  return c.json(newDisaster);
});

disasterApi.patch("/:id/status", id(), async (c) => {
  const { id } = c.req.valid("param");
  await disasterController.updateStatusToFinished(id);
  return c.body(null, 204);
});

disasterApi.patch("/:id/location", id(), json(addLocation), async (c) => {
  // const user = c.get("jwtPayload").sub;
  const user = "68f8624745a7d6b0581e2cae";
  const { id } = c.req.valid("param");
  const location = c.req.valid("json");
  const disaster = await disasterController.upsertLocation(id, location, user);
  return c.json(disaster);
});

const affectedPeopleApi = new Hono<App>().basePath("/:id/affected-people");
disasterApi.route("/", affectedPeopleApi);

affectedPeopleApi.post("/", id(), json(addAffectedPeople), async (c) => {
  const { id } = c.req.valid("param");
  const affectedPeople = c.req.valid("json");
  const disaster = await disasterController.addAffectedPeople(
    id,
    affectedPeople
  );
  return c.json(disaster);
});

affectedPeopleApi.put(
  "/:index",
  id({ id: "oid", index: "number" }),
  json(addAffectedPeople),
  async (c) => {
    const { id, index } = c.req.valid("param");
    const affectedPeople = c.req.valid("json");
    const disaster = await disasterController.updateAffectedPeople(
      id,
      index,
      affectedPeople
    );
    return c.json(disaster);
  }
);

affectedPeopleApi.delete(
  "/:index",
  id({ id: "oid", index: "number" }),
  async (c) => {
    const { id, index } = c.req.valid("param");
    const disaster = await disasterController.removeAffectedPeople(id, index);
    return c.json(disaster);
  }
);
