import { subtypes as disasterSubtypes } from "@/types/disaster.model";
import { badges, interactions, roles, User } from "@/types/user.model";
import { values } from "@/types/util.model";
import { Document, model, Schema } from "mongoose";

const userSchema = new Schema<User & Document>({
  email: { type: String, required: true, unique: true },
  name: String,
  role: { type: String, enum: values(roles), default: "USER" },
  profile: {
    profession: String,
    residence: { country: String, city: String },
    bloodType: String,
    languages: [String],
    skills: [String],
  },
  preferences: {
    followedDisasterTypes: {
      type: [String],
      enum: values(disasterSubtypes),
      default: [],
    },
    savedDisasters: [{ type: Schema.Types.ObjectId, ref: "disasters" }],
    interactionHistory: [
      {
        date: Date,
        disaster: { type: Schema.Types.ObjectId, ref: "disasters" },
        action: { type: String, enum: values(interactions), required: true },
      },
    ],
  },
  badges: [
    {
      type: { type: String, enum: values(badges), required: true },
      disaster: { type: Schema.Types.ObjectId, ref: "disasters" },
      event: String,
      date: Date,
    },
  ],
  createdAt: { type: Date, default: Date.now },
  lastActive: { type: Date, default: Date.now },
});

export const userRepo = model<User & Document>("users", userSchema);
