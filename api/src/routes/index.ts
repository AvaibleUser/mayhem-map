import { alertsApi } from "@/routes/alert-api";
import { disasterApi } from "@/routes/disaster-api";
import { eventsApi } from "@/routes/event-api";
import { usersApi } from "@/routes/user-api";
import { App } from "@/types/util.model";
import { Hono } from "hono";

export const routes = new Hono<App>()
  .route("/", disasterApi)
  .route("/", eventsApi)
  .route("/", alertsApi)
  .route("/", usersApi);
