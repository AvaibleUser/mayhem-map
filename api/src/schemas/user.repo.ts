import { subtypes as disasterSubtypes } from "@/types/disaster.model";
import { badges, interactions, roles, User } from "@/types/user.model";
import { values } from "@/types/util.model";
import { Document, model, ObjectId, Schema } from "mongoose";

const userSchema = new Schema<User & Document<ObjectId>>({
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: values(roles), default: "USER" },
  profile: {
    profession: String,
    residence: { country: String, city: String },
    bloodType: String,
    languages: { type: [String], required: true },
    skills: { type: [String], default: [] },
  },
  preferences: {
    followedDisasterTypes: {
      type: [String],
      enum: values(disasterSubtypes),
      default: [],
    },
    savedDisasters: {
      type: [{ type: Schema.Types.ObjectId, ref: "disasters" }],
      default: [],
    },
    interactionHistory: {
      type: [
        {
          date: { type: Date, default: Date.now },
          disaster: { type: Schema.Types.ObjectId, ref: "disasters" },
          action: { type: String, enum: values(interactions), required: true },
        },
      ],
      default: [],
    },
  },
  badges: {
    type: [
      new Schema({
        type: { type: String, enum: values(badges), required: true },
        disaster: { type: Schema.Types.ObjectId, ref: "disasters" },
        event: String,
        date: Date,
      }),
    ],
    default: [],
  },
  deleted: { type: Boolean, default: false },
  banned: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  lastActive: { type: Date, default: Date.now },
});

export const userRepo = model<User & Document<ObjectId>>("users", userSchema);
