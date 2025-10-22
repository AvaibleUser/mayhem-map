import { disasterRepo } from "@/schemas/disaster.repo";
import {
  AddAffectedPeople,
  AddDisaster,
  AddLocation,
  Disaster,
  DisasterProjection,
  Status as DisasterStatus,
  Subtype as DisasterSubtype,
  Type as DisasterType,
} from "@/types/disaster.model";
import { NotFoundException } from "@/types/exception.model";
import { ObjectId } from "mongoose";

export type Filter = {
  type?: DisasterType;
  subtype?: DisasterSubtype;
  status?: DisasterStatus;
};

export const disasterController = {
  findAll: async (filter: Filter = {}): Promise<DisasterProjection[]> => {
    const disasters = await disasterRepo.find(filter, {
      details: 0,
      affectedPeople: { $slice: -1 },
      images: { $slice: -3 },
    });
    return disasters.map((disaster) => disaster.toObject());
  },

  find: async (id: ObjectId): Promise<Disaster> => {
    const disaster = await disasterRepo.findById(id);
    if (!disaster) {
      throw new NotFoundException("El desastre no se ha encontrado");
    }
    return disaster.toObject() satisfies Disaster;
  },

  add: async (disaster: AddDisaster, user: string): Promise<Disaster> => {
    const newDisaster = await disasterRepo.create({
      ...disaster,
      createdBy: user,
    });
    return newDisaster.toObject() satisfies Disaster;
  },

  update: async (id: ObjectId, disaster: AddDisaster): Promise<Disaster> => {
    const updatedDisaster = await disasterRepo.findOneAndUpdate(
      { _id: id, status: { $ne: "FINISHED" } },
      disaster,
      { new: true }
    );
    if (!updatedDisaster) {
      throw new NotFoundException(
        "El desastre no se ha encontrado o ya ha finalizado"
      );
    }
    return updatedDisaster.toObject() satisfies Disaster;
  },

  updateStatusToFinished: async (id: ObjectId): Promise<Disaster> => {
    const updatedDisaster = await disasterRepo.findOneAndUpdate(
      { _id: id, status: { $ne: "FINISHED" } },
      { status: "FINISHED" },
      { new: true }
    );
    if (!updatedDisaster) {
      throw new NotFoundException(
        "El desastre no se ha encontrado o ya ha finalizado"
      );
    }
    return updatedDisaster.toObject() satisfies Disaster;
  },

  upsertLocation: async (
    id: ObjectId,
    location: AddLocation,
    user: string
  ): Promise<Disaster> => {
    const updatedDisaster = await disasterRepo.findOneAndUpdate(
      { _id: id, status: { $ne: "FINISHED" } },
      { location: { ...location, updatedBy: user } },
      { new: true }
    );
    if (!updatedDisaster) {
      throw new NotFoundException(
        "El desastre no se ha encontrado o ya ha finalizado"
      );
    }
    return updatedDisaster.toObject() satisfies Disaster;
  },

  addAffectedPeople: async (
    id: ObjectId,
    affectedPeople: AddAffectedPeople
  ): Promise<Disaster> => {
    const updatedDisaster = await disasterRepo.findOneAndUpdate(
      { _id: id, status: { $ne: "FINISHED" } },
      { $push: { affectedPeople } },
      { new: true }
    );
    if (!updatedDisaster) {
      throw new NotFoundException(
        "El desastre no se ha encontrado o ya ha finalizado"
      );
    }
    return updatedDisaster.toObject() satisfies Disaster;
  },

  updateAffectedPeople: async (
    id: ObjectId,
    index: number,
    affectedPeople: AddAffectedPeople
  ): Promise<Disaster> => {
    const updatedDisaster = await disasterRepo.findOneAndUpdate(
      { _id: id, status: { $ne: "FINISHED" } },
      { [`affectedPeople.${index}`]: affectedPeople },
      { new: true }
    );
    if (!updatedDisaster) {
      throw new NotFoundException(
        "El desastre no se ha encontrado o ya ha finalizado"
      );
    }
    return updatedDisaster.toObject() satisfies Disaster;
  },

  removeAffectedPeople: async (
    id: ObjectId,
    index: number
  ): Promise<Disaster> => {
    const updatedDisaster = await disasterRepo.findOneAndUpdate(
      { _id: id, status: { $ne: "FINISHED" } },
      { $pull: { affectedPeople: { index } } },
      { new: true }
    );
    if (!updatedDisaster) {
      throw new NotFoundException(
        "El desastre no se ha encontrado o ya ha finalizado"
      );
    }
    return updatedDisaster.toObject() satisfies Disaster;
  },
};
