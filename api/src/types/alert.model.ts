import { geometry } from "@/types/util.model";
import { ObjectId } from "mongoose";
import * as z from "zod";

export interface Alert {
  _id: ObjectId;
  disaster: ObjectId;
  content: {
    text: string;
    geometry?: {
      type: "Point" | "Polygon";
      coordinates: [number, number] | [number, number][][];
    };
    media?: string[];
  };
  status: {
    verified: boolean;
    sensitive: boolean;
    inappropriate: boolean;
    reason?: string;
  };
  createdAt: Date;
}
export type { Alert as AlertModel };

export const addAlert = z.object({
  content: z.object({
    text: z.string(),
    geometry: geometry.optional().catch(() => undefined),
    media: z.array(z.string()).optional(),
  }),
});

export type AddAlert = z.infer<typeof addAlert>;
