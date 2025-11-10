import { disasterController } from "@/controllers/disaster.controller";
import {
  authenticated,
  form,
  id,
  json,
  query,
  rolesAllowed,
} from "@/routes/middleware";
import {
  addAffectedPeople,
  addDisaster,
  addLocation,
  filter as disasterFilter,
} from "@/types/disaster.model";
import { addImage, App } from "@/types/util.model";
import { Hono } from "hono";

const affectedPeopleApi = new Hono<App>().basePath("/:id/affected-people");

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

export const disasterApi = new Hono<App>().basePath("/disasters");

disasterApi.get("/", query(disasterFilter), async (c) => {
  const filter = c.req.valid("query");
  const disasters = await disasterController.findAll(filter);
  return c.json(disasters);
});

disasterApi.get("/earthquakes", async (c) => {
  const disasters = await disasterController.findAllEarthquakes();
  return c.json(disasters);
});

disasterApi.get("/:id", id(), async (c) => {
  const { id } = c.req.valid("param");
  const disaster = await disasterController.find(id);
  return c.json(disaster);
});

disasterApi.post(
  "/",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  json(addDisaster),
  async (c) => {
    const { sub: user } = c.get("jwtPayload");
    const disaster = c.req.valid("json");
    const newDisaster = await disasterController.add(disaster, user);
    return c.json(newDisaster, 201);
  }
);

disasterApi.put(
  "/:id",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id(),
  json(addDisaster),
  async (c) => {
    const { id } = c.req.valid("param");
    const disaster = c.req.valid("json");
    const newDisaster = await disasterController.update(id, disaster);
    return c.json(newDisaster);
  }
);

disasterApi.patch(
  "/:id/status",
  authenticated,
  rolesAllowed("ADMIN"),
  id(),
  async (c) => {
    const { id } = c.req.valid("param");
    await disasterController.updateStatusToFinished(id);
    return c.body(null, 204);
  }
);

disasterApi.patch(
  "/:id/location",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id(),
  json(addLocation),
  async (c) => {
    const { sub: user } = c.get("jwtPayload");
    const { id } = c.req.valid("param");
    const location = c.req.valid("json");
    const disaster = await disasterController.upsertLocation(
      id,
      location,
      user
    );
    return c.json(disaster);
  }
);

disasterApi.patch(
  "/:id/images",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id(),
  form(addImage),
  async (c) => {
    const { id } = c.req.valid("param");
    const image = c.req.valid("form");
    const disaster = await disasterController.addImage(id, image);
    return c.json(disaster);
  }
);

disasterApi.delete(
  "/:id/images/:index",
  authenticated,
  rolesAllowed("ADMIN", "JOURNALIST"),
  id({ id: "oid", index: "number" }),
  async (c) => {
    const { id, index } = c.req.valid("param");
    const disaster = await disasterController.removeImage(id, index);
    return c.json(disaster);
  }
);

disasterApi.route("/", affectedPeopleApi);
