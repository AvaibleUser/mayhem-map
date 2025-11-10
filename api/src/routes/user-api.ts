import { userController } from "@/controllers/user.controller";
import { authenticated, id, json } from "@/routes/middleware";
import { addUser, login } from "@/types/user.model";
import { App } from "@/types/util.model";
import { Hono } from "hono";

const users = new Hono<App>().basePath("/users");

users.get("/:id", id(), async (c) => {
  const { id } = c.req.valid("param");
  const user = await userController.find(id);
  return c.json(user);
});

users.put("/me", authenticated, json(addUser), async (c) => {
  const { sub: id } = c.get("jwtPayload");
  const user = c.req.valid("json");
  const updatedUser = await userController.update(id, user);
  return c.json(updatedUser);
});

users.delete("/me", authenticated, async (c) => {
  const { sub: id } = c.get("jwtPayload");
  const user = await userController.remove(id);
  return c.json(user);
});

const auth = new Hono<App>().basePath("/auth");

auth.post("/login", json(login), async (c) => {
  const login = c.req.valid("json");
  const token = await userController.login(login);
  return c.json(token);
});

auth.post("/register", json(addUser), async (c) => {
  const user = c.req.valid("json");
  const token = await userController.add(user);
  return c.json(token);
});

export const usersApi = new Hono<App>().route("/", users).route("/", auth);
