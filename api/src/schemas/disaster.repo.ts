import {
  causes,
  Disaster,
  Earthquake,
  Famine,
  Flood,
  ForestFire,
  Genocide,
  HumanRightsViolation,
  humanSubtypes,
  status,
  types,
  War,
} from "@/types/disaster.model";
import { values } from "@/types/util.model";
import { Document, model, ObjectId, Schema } from "mongoose";

const location = {
  country: String,
  region: String,
  city: String,
  geometry: {
    type: { type: String, enum: ["Point", "Polygon"] },
    coordinates: { type: Schema.Types.Mixed, index: "2dsphere" },
  },
};

const disasterSchema = new Schema<Disaster & Document<ObjectId>>(
  {
    name: String,
    startDate: { type: Date, required: true },
    endDate: Date,
    location,
    description: { type: String, required: true },
    affectedPeople: [
      {
        dead: { type: Number, default: 0 },
        injured: { type: Number, default: 0 },
        displaced: { type: Number, default: 0 },
        missing: { type: Number, default: 0 },
        total: { type: Number, default: 0 },
        percentage: {
          type: Number,
          default: function () {
            const last = this.affectedPeople[this.affectedPeople.length - 2];
            return (
              (last.dead + last.injured + last.displaced + last.missing) /
              last.total
            );
          },
        },
        updatedAt: { type: Date, default: Date.now },
        updatedBy: { type: Schema.Types.ObjectId, ref: "users" },
        description: String,
      },
    ],
    images: [
      {
        caption: String,
        url: String,
        verified: { type: Boolean, default: false },
        labels: [String],
        contextMatch: Number,
      },
    ],
    status: { type: String, enum: values(status), default: "ACTIVE" },
    createdBy: { type: Schema.Types.ObjectId, ref: "users", required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { discriminatorKey: "subtype" }
);

export const disasterRepo = model<Disaster & Document<ObjectId>>(
  "disasters",
  disasterSchema
);

export const earthquakeRepo = disasterRepo.discriminator<
  Earthquake & Document<ObjectId>
>(
  "EARTHQUAKE",
  new Schema<Earthquake & Document<ObjectId>>({
    type: { type: String, enum: [types.NATURAL], default: types.NATURAL },
    details: {
      magnitude: Number,
      depth: Number,
      distanceToNearestTown: Number,
      perceivedIntensity: Number,
      aftershockOf: { type: Schema.Types.ObjectId, ref: "disasters" },
    },
  })
);

export const floodRepo = disasterRepo.discriminator<Flood & Document<ObjectId>>(
  "FLOOD",
  new Schema<Flood & Document<ObjectId>>({
    type: { type: String, enum: [types.NATURAL], default: types.NATURAL },
    details: {
      waterLevel: Number,
      affectedArea: String,
      estimatedDuration: Number,
      damages: {
        crops: Number,
        livestock: Number,
        infrastructure: Number,
        houses: Number,
      },
    },
  })
);

export const forestFireRepo = disasterRepo.discriminator<
  ForestFire & Document<ObjectId>
>(
  "FOREST_FIRE",
  new Schema<ForestFire & Document<ObjectId>>({
    type: { type: String, enum: [types.NATURAL], default: types.NATURAL },
    details: {
      affectedArea: Number,
      levelOfSpread: Number,
      resourcesDeployed: String,
      cause: { type: String, enum: values(causes) },
      weatherConditions: {
        temperature: Number,
        humidity: Number,
        windSpeed: Number,
      },
    },
  })
);

export const warRepo = disasterRepo.discriminator<War & Document<ObjectId>>(
  "WAR",
  new Schema<War & Document<ObjectId>>({
    type: { type: String, enum: [types.HUMAN], default: types.HUMAN },
    details: {
      actorsInvolved: [{ name: String, date: Date }],
      armamentUsed: [String],
    },
  })
);

export const genocideRepo = disasterRepo.discriminator<
  Genocide & Document<ObjectId>
>(
  "GENOCIDE",
  new Schema<Genocide & Document<ObjectId>>({
    type: { type: String, enum: [types.HUMAN], default: types.HUMAN },
    details: {
      incidents: [{ date: Date, location, details: String, images: [String] }],
    },
  })
);

export const humanRightsViolationRepo = disasterRepo.discriminator<
  HumanRightsViolation & Document
>(
  "HUMAN_RIGHTS_VIOLATION",
  new Schema<HumanRightsViolation & Document<ObjectId>>({
    type: { type: String, enum: [types.HUMAN], default: types.HUMAN },
    details: {
      type: { type: String, enum: values(humanSubtypes) },
      person: {
        name: String,
        age: Number,
        nationality: String,
        gender: String,
        race: String,
        height: Number,
        weight: Number,
        hairColor: String,
        eyeColor: String,
        physicalDisabilities: [String],
        mentalDisabilities: [String],
        additionalInformation: String,
      },
      lastSeen: { date: Date, location },
      details: String,
      personalItems: [String],
      comments: [String],
    },
  })
);

export const famineRepo = disasterRepo.discriminator<
  Famine & Document<ObjectId>
>(
  "FAMINE",
  new Schema<Famine & Document<ObjectId>>({
    type: { type: String, enum: [types.HUMAN], default: types.HUMAN },
    details: {
      indexOfMalnutrition: Number,
      infantMortality: Number,
      generalMortality: Number,
      potentialCauses: [String],
    },
  })
);
