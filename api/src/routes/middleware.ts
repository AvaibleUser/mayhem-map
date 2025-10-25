import { jwtConfig } from "@/config/auth.config";
import {
  BadRequestException,
  UnauthorizedException,
} from "@/types/exception.model";
import { Role } from "@/types/user.model";
import { App, id as idSchema, Shape } from "@/types/util.model";
import { zValidator } from "@hono/zod-validator";
import { ErrorHandler, MiddlewareHandler, ValidationTargets } from "hono";
import { HTTPException } from "hono/http-exception";
import { jwt } from "hono/jwt";
import * as z from "zod";

export const authenticated: MiddlewareHandler<App> = jwt({
  secret: jwtConfig.publicKey,
  alg: jwtConfig.alg,
});

export function rolesAllowed(...roles: Role[]): MiddlewareHandler<App> {
  return async (c, next) => {
    const payload = c.get("jwtPayload");
    if (payload.role.some((role) => roles.includes(role))) {
      return await next();
    }
    throw new UnauthorizedException("No tiene los permisos suficientes");
  };
}

export function exceptionHandler(): ErrorHandler<App> {
  return (err, c) => {
    console.error(err);
    let status = err instanceof HTTPException ? err.status : 500;
    const response: any = { message: err.message, timestamp: Date.now() };
    if (
      err.cause &&
      "name" in (err.cause as any) &&
      (err.cause as any).name.includes("JwtToken")
    ) {
      response["message"] =
        "Su sesión ha expirado, cierra la sesión y vuelve a iniciar";
      status = 418;
    }
    if (err instanceof BadRequestException) {
      response["errors"] = err.errors;
    }
    return c.json(response, status);
  };
}

export const zv = <T extends z.ZodType, Target extends keyof ValidationTargets>(
  target: Target,
  schema: T
) =>
  zValidator(target, schema, (result, _) => {
    if (!result.success) {
      throw new BadRequestException(
        "Los campos no son válidos",
        JSON.parse(result.error.message)
      );
    }
  });

export const query = <T extends z.ZodType>(schema: T) => zv("query", schema);

export const param = <T extends z.ZodType>(schema: T) => zv("param", schema);

export const id = <T extends Shape = { id: "oid" }>(idSpecs?: T) =>
  param(idSchema(idSpecs ?? ({ id: "oid" } as unknown as T)));

export const json = <T extends z.ZodType>(schema: T) => zv("json", schema);

export const form = <T extends z.ZodType>(schema: T) => zv("form", schema);
