import { Role } from "@/types/user.model";
import { JwtVariables } from "hono/jwt";
import { JWTPayload } from "hono/utils/jwt/types";
import { ObjectId, Schema } from "mongoose";
import * as z from "zod";

export type Enum<T> = T[keyof T];

export function values<T extends object>(obj: T): Enum<T>[] {
  return Object.values(obj);
}

export type Jwt = JWTPayload & {
  iss: string;
  sub: string;
  exp: number;
  iat: number;
  role: Role[];
};

export type App = { Variables: JwtVariables<Jwt> };

export const pageable = z.object({
  page: z.string().default("0").pipe(z.coerce.number()),
  size: z.string().default("20").pipe(z.coerce.number()),
  sort: z.string().optional(),
  order: z.string().optional(),
});

export type Pageable = z.infer<typeof pageable>;

export interface Paged<T> {
  content: T[];
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}

export type Shape = { [x: string]: "oid" | "number" };

export const id = <T extends Shape>(idSpecs: T) =>
  Object.entries(idSpecs).reduce(
    (acc, [name, type]) =>
      acc.extend({
        [name]: type === "oid" ? z.custom<ObjectId>() : z.coerce.number(),
      }),
    z.object({})
  ) as z.ZodObject<{
    -readonly [P in keyof T]: T[P] extends "oid"
      ? z.ZodCustom<ObjectId, string>
      : z.ZodNumber;
  }>;

export const file = (filename: string, multiple: boolean = false) =>
  z.object({
    [filename]: multiple ? z.array(z.instanceof(File)) : z.instanceof(File),
  });

export const geometrySchema = new Schema({
  type: { type: String, enum: ["Point", "Polygon"] },
  coordinates: { type: Schema.Types.Mixed },
});

export const geometry = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("Point"),
    coordinates: z.array(z.number()).min(2).max(2),
  }),
  z.object({
    type: z.literal("Polygon"),
    coordinates: z.array(z.array(z.array(z.number()).min(2).max(2)).min(4)),
  }),
]);

export const addImage = z.object({
  caption: z.string(),
  file: z.instanceof(File),
});

export type AddImage = z.infer<typeof addImage>;
