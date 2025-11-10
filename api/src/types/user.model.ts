import { Subtype as DisasterSubtype } from "@/types/disaster.model";
import { Enum } from "@/types/util.model";
import { ObjectId } from "mongoose";
import * as z from "zod";

export const roles = {
  USER: "USER",
  JOURNALIST: "JOURNALIST",
  ADMIN: "ADMIN",
} as const;

export type Role = Enum<typeof roles>;

export const interactions = {
  VIEWED: "VIEWED",
  SHARED: "SHARED",
  REPORTED: "REPORTED",
} as const;

export type Interaction = Enum<typeof interactions>;

export const badges = {
  VOLUNTEER: "VOLUNTEER",
  REPORTER: "REPORTER",
  SPREADER: "SPREADER",
};

export type Badge = Enum<typeof badges>;

export interface User {
  _id: ObjectId;
  email: string;
  name: string;
  password: string;
  role: Role;
  profile: {
    profession?: string;
    residence: { country?: string; city?: string };
    bloodType?: string;
    languages: string[];
    skills: string[];
  };
  preferences: {
    followedDisasterTypes: DisasterSubtype[];
    savedDisasters: ObjectId[];
    interactionHistory: {
      disaster: ObjectId;
      action: Interaction;
      date: Date;
    }[];
  };
  badges: { type: Badge; disaster: ObjectId; event: string; date: Date }[];
  deleted: boolean;
  banned: boolean;
  createdAt: Date;
  lastActive: Date;
}

export type PublicUser = Omit<User, "password">;

export type Token = PublicUser & { token: string };

export const addUser = z.object({
  email: z.email(),
  name: z.string().nonempty(),
  password: z.string().nonempty(),
  profile: z.object({
    profession: z.string().optional(),
    residence: z.object({
      country: z.string().optional(),
      city: z.string().optional(),
    }),
    bloodType: z.string().optional(),
    languages: z.array(z.string()).min(1),
    skills: z.array(z.string()),
  }),
});

export type AddUser = z.infer<typeof addUser>;

export const login = z.object({
  email: z.email(),
  password: z.string().nonempty(),
});

export type Login = z.infer<typeof login>;
