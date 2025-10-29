import "@/config/db.config";
import { routes } from "@/routes";
import { exceptionHandler } from "@/routes/middleware";
import { App } from "@/types/util.model";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { showRoutes } from "hono/dev";
import { logger } from "hono/logger";

const app = new Hono<App>()
  .use("/*", cors())
  .use(logger())
  .onError(exceptionHandler())
  .route("/api", routes);

if (process.env.DEBUG) {
  showRoutes(app, {
    verbose: true,
  });
}

export default {
  fetch: app.fetch,
  port: process.env.PORT || 3000,
};
