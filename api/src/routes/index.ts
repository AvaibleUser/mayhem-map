import { App } from "@/types/util.model";
import { Hono } from "hono";

export const routes = new Hono<App>()
  // .route("/", someRoutes);
