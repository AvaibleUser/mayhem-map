import { EventModel, severity, type } from "@/types/event.model";
import { geometrySchema, values } from "@/types/util.model";
import { Document, model, ObjectId, Schema } from "mongoose";

const eventSchema = new Schema<EventModel & Document<ObjectId>>({
  disaster: { type: Schema.Types.ObjectId, ref: "disasters", required: true },
  date: { type: Date, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  geometry: { type: geometrySchema },
  type: { type: String, enum: values(type), required: true },
  severity: { type: String, enum: values(severity), required: true },
  affectedPeople: {
    dead: { type: Number, default: 0 },
    injured: { type: Number, default: 0 },
    displaced: { type: Number, default: 0 },
  },
  images: [{ url: String, caption: String }],
  sources: [String],
  createdAt: { type: Date, default: Date.now },
  createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
});

export const eventRepo = model<EventModel & Document<ObjectId>>(
  "events",
  eventSchema
);
