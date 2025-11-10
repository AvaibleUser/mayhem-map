import { Enum, geometry, values } from "@/types/util.model";
import { ObjectId } from "mongoose";
import * as z from "zod";

export const type = {
  UPDATE: "UPDATE",
  INCIDENT: "INCIDENT",
  RESPONSE: "RESPONSE",
  INVESTIGATION: "INVESTIGATION",
  AID_RECEIVED: "AID_RECEIVED",
} as const;

export type Type = Enum<typeof type>;
export type { Type as EventType };

export const severity = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
  CRITICAL: "CRITICAL",
} as const;

export type Severity = Enum<typeof severity>;
export type { Severity as EventSeverity };

export interface Event {
  _id: ObjectId;
  disaster: ObjectId;
  date: Date;
  title: string;
  description: string;
  geometry?: {
    type: "Point" | "Polygon";
    coordinates: [number, number] | [number, number][][];
  };
  type: Type;
  severity: Severity;
  affectedPeople?: {
    dead?: number;
    injured?: number;
    displaced?: number;
  };
  images?: { url: string; caption?: string }[];
  sources?: string[];
  createdAt: Date;
  createdBy: ObjectId;
}
export type { Event as EventModel };

export const addEvent = z.object({
  date: z.coerce.date(),
  title: z.string(),
  description: z.string(),
  geometry: geometry.optional().catch(() => undefined),
  type: z.enum(values(type)),
  severity: z.enum(values(severity)),
  affectedPeople: z
    .object({
      dead: z
        .number()
        .optional()
        .catch(() => undefined),
      injured: z
        .number()
        .optional()
        .catch(() => undefined),
      displaced: z
        .number()
        .optional()
        .catch(() => undefined),
    })
    .optional(),
  sources: z.array(z.string()).optional(),
});

export type AddEvent = z.infer<typeof addEvent>;
