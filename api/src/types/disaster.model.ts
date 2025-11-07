import { Enum, pageable, values } from "@/types/util.model";
import { ObjectId } from "mongoose";
import * as z from "zod";

export const types = { NATURAL: "NATURAL", HUMAN: "HUMAN" } as const;

export type Type = Enum<typeof types>;

export const naturalSubtypes = {
  EARTHQUAKE: "EARTHQUAKE",
  FLOOD: "FLOOD",
  FOREST_FIRE: "FOREST_FIRE",
} as const;

export const humanSubtypes = {
  WAR: "WAR",
  GENOCIDE: "GENOCIDE",
  HUMAN_RIGHTS_VIOLATION: "HUMAN_RIGHTS_VIOLATION",
  FAMINE: "FAMINE",
} as const;

export const subtypes = { ...naturalSubtypes, ...humanSubtypes } as const;

export type NaturalSubtype = Enum<typeof naturalSubtypes>;
export type HumanSubtype = Enum<typeof humanSubtypes>;
export type Subtype = NaturalSubtype | HumanSubtype;

export interface Location {
  country: string;
  region: string;
  city: string;
  geometry: {
    type: "Point" | "Polygon";
    coordinates: [number, number] | [number, number][][];
  };
}

export const status = {
  ACTIVE: "ACTIVE",
  MONITORING: "MONITORING",
  FINISHED: "FINISHED",
} as const;

export type Status = Enum<typeof status>;

export interface Disaster<
  T extends Type = Type,
  ST extends Subtype = Subtype,
  D = unknown
> {
  _id?: ObjectId;
  name?: string;
  type: T;
  subtype: ST;
  details: D;
  startDate: Date;
  endDate?: Date;
  location: Location;
  description: string;
  status: Status;
  affectedPeople: {
    dead: number;
    injured: number;
    displaced: number;
    missing: number;
    total: number;
    percentage?: number;
    updatedAt?: Date;
    updatedBy?: ObjectId;
    description?: string;
  }[];
  images: {
    caption: string;
    url: string;
    sensible: boolean;
    labels: string[];
  }[];
  createdBy: ObjectId;
  createdAt: Date;
}

export type NaturalDisaster<
  NST extends NaturalSubtype = NaturalSubtype,
  D = unknown
> = Disaster<"NATURAL", NST, D>;

export type Earthquake = NaturalDisaster<
  "EARTHQUAKE",
  {
    magnitude: number;
    depth: number;
    distanceToNearestTown: number;
    perceivedIntensity: number;
    aftershockOf?: ObjectId;
  }
>;

export type Flood = NaturalDisaster<
  "FLOOD",
  {
    waterLevel: number;
    affectedArea: string;
    estimatedDuration: number;
    damages: {
      crops: number;
      livestock: number;
      infrastructure: number;
      houses: number;
    };
  }
>;

export const causes = {
  NATURAL: "NATURAL",
  HUMAN: "HUMAN",
  UNDETERMINED: "UNDETERMINED",
} as const;

export type Cause = Enum<typeof causes>;

export type ForestFire = NaturalDisaster<
  "FOREST_FIRE",
  {
    affectedArea: number;
    cause: Cause;
    levelOfSpread: number;
    resourcesDeployed: string[];
    weatherConditions: {
      temperature: number;
      humidity: number;
      windSpeed: number;
    };
  }
>;

export type HumanDisaster<
  HST extends HumanSubtype = HumanSubtype,
  D = unknown
> = Disaster<"HUMAN", HST, D>;

export type War = HumanDisaster<
  "WAR",
  { actorsInvolved: { name: string; date: Date }[]; armamentUsed: string[] }
>;

export type Genocide = HumanDisaster<
  "GENOCIDE",
  {
    incidents: {
      date: Date;
      details: string;
    }[];
  }
>;

export const humanRightsViolations = {
  ASSASSINATION: "ASSASSINATION",
  DISAPPEARANCE: "DISAPPEARANCE",
  DETENTION: "DETENTION",
} as const;

export type HumanRightsViolationSubtype = Enum<typeof humanRightsViolations>;

export type HumanRightsViolation = HumanDisaster<
  "HUMAN_RIGHTS_VIOLATION",
  {
    type: HumanRightsViolationSubtype;
    person: {
      name: string;
      age: number;
      nationality: string;
      gender: string;
      race: string;
      height: number;
      weight: number;
      hairColor: string;
      eyeColor: string;
      physicalDisabilities: string[];
      mentalDisabilities: string[];
      additionalInformation: string;
    };
    lastSeen: Date;
    details: string;
    personalItems: string[];
    comments: string[];
  }
>;

export type Famine = HumanDisaster<
  "FAMINE",
  {
    indexOfMalnutrition: number;
    infantMortality: number;
    generalMortality: number;
    potentialCauses: string[];
  }
>;

export const filter = pageable.extend({
  type: z.enum(values(types)).optional(),
  subtype: z.enum(values(subtypes)).optional(),
  status: z.enum(values(status)).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  point: z.array(z.coerce.number()).min(2).max(2).optional(),
  radius: z.coerce.number().optional(),
});

export type Filter = z.infer<typeof filter>;

export type DisasterProjection = Omit<Disaster, "details">;

export const addLocation = z.object({
  country: z.string(),
  region: z.string().optional(),
  city: z.string().optional(),
  geometry: z.discriminatedUnion("type", [
    z.object({
      type: z.literal("Point"),
      coordinates: z.array(z.number()).min(2).max(2),
    }),
    z.object({
      type: z.literal("Polygon"),
      coordinates: z.array(z.array(z.array(z.number()).min(2).max(2)).min(3)),
    }),
  ]),
});

export type AddLocation = z.infer<typeof addLocation>;

export const addImage = z.object({
  caption: z.string(),
  file: z.instanceof(File),
});

export type AddImage = z.infer<typeof addImage>;

export const addAffectedPeople = z.object({
  dead: z.number().optional(),
  injured: z.number().optional(),
  displaced: z.number().optional(),
  missing: z.number().optional(),
  total: z.number().optional(),
  description: z.string().optional(),
});

export type AddAffectedPeople = z.infer<typeof addAffectedPeople>;

const optionalDate = z.preprocess((value) => {
  if (!value || typeof value !== "string") return undefined;
  return new Date(value);
}, z.date().optional());

const baseDisaster = z.object({
  name: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: optionalDate,
  description: z.string(),
});

const naturalDisaster = baseDisaster.extend({ type: z.literal("NATURAL") });
const humanDisaster = baseDisaster.extend({ type: z.literal("HUMAN") });

export const addDisaster = z.discriminatedUnion("type", [
  z.discriminatedUnion("subtype", [
    naturalDisaster.extend({
      subtype: z.literal("EARTHQUAKE"),
      details: z.object({
        magnitude: z.number().min(0).max(10).multipleOf(0.1),
        depth: z.number().min(0).max(12).multipleOf(1).optional(),
        distanceToNearestTown: z.number().min(0).optional(),
        perceivedIntensity: z.number().optional(),
        aftershockOf: z.custom<ObjectId>().optional(),
      }),
    }),
    naturalDisaster.extend({
      subtype: z.literal("FLOOD"),
      details: z.object({
        waterLevel: z.number().min(0).optional(),
        affectedArea: z.string(),
        estimatedDuration: z.number().min(0).optional(),
        damages: z.object({
          crops: z.number().min(0).optional(),
          livestock: z.number().min(0).optional(),
          infrastructure: z.number().min(0).optional(),
          houses: z.number().min(0).optional(),
        }),
      }),
    }),
    naturalDisaster.extend({
      subtype: z.literal("FOREST_FIRE"),
      details: z.object({
        affectedArea: z.number().min(0).optional(),
        cause: z.enum(values(causes)).default("UNDETERMINED"),
        levelOfSpread: z.number().min(0).optional(),
        resourcesDeployed: z.array(z.string()).default([]),
        weatherConditions: z.object({
          temperature: z.number().optional(),
          humidity: z.number().optional(),
          windSpeed: z.number().optional(),
        }),
      }),
    }),
  ]),
  z.discriminatedUnion("subtype", [
    humanDisaster.extend({
      subtype: z.literal("WAR"),
      details: z.object({
        actorsInvolved: z
          .array(z.object({ name: z.string(), date: z.coerce.date() }))
          .min(2),
        armamentUsed: z.array(z.string()).min(1),
      }),
    }),
    humanDisaster.extend({
      subtype: z.literal("GENOCIDE"),
      details: z.object({
        incidents: z
          .array(
            z.object({
              date: z.coerce.date(),
              details: z.string(),
            })
          )
          .min(1),
      }),
    }),
    humanDisaster.extend({
      subtype: z.literal("HUMAN_RIGHTS_VIOLATION"),
      details: z.object({
        type: z.enum(values(humanRightsViolations)),
        person: z.object({
          name: z.string(),
          age: z.number(),
          nationality: z.string(),
          gender: z.string(),
          race: z.string().optional(),
          height: z.number().optional(),
          weight: z.number().optional(),
          hairColor: z.string().optional(),
          eyeColor: z.string().optional(),
          physicalDisabilities: z.array(z.string()).default([]),
          mentalDisabilities: z.array(z.string()).default([]),
          additionalInformation: z.string().optional(),
        }),
        lastSeen: optionalDate,
        details: z.string(),
        personalItems: z.array(z.string()).default([]),
        comments: z.array(z.string()).default([]),
      }),
    }),
    humanDisaster.extend({
      subtype: z.literal("FAMINE"),
      details: z.object({
        indexOfMalnutrition: z.number(),
        infantMortality: z.number().optional(),
        generalMortality: z.number().optional(),
        potentialCauses: z.array(z.string()).min(1),
      }),
    }),
  ]),
]);

export type AddDisaster = z.infer<typeof addDisaster>;
