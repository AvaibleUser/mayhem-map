import { AlertModel } from "@/types/alert.model";
import { geometrySchema } from "@/types/util.model";
import { Document, model, ObjectId, Schema } from "mongoose";

const alertSchema = new Schema<AlertModel & Document<ObjectId>>({
  disaster: { type: Schema.Types.ObjectId, ref: "disasters", required: true },
  content: {
    text: { type: String, required: true },
    geometry: { type: geometrySchema },
    media: [{ caption: String, url: String }],
  },
  status: {
    verified: { type: Boolean, default: false },
    sensitive: { type: Boolean, default: false },
    inappropriate: { type: Boolean, default: false },
    reason: String,
  },
  createdAt: { type: Date, default: Date.now },
});

export const alertRepo = model<AlertModel & Document<ObjectId>>(
  "alerts",
  alertSchema
);
