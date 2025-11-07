import { uploadFile } from "@/integrations/gcp-storage";
import { detectImage } from "@/integrations/gcp-vision";
import { disasterRepo } from "@/schemas/disaster.repo";
import {
  AddAffectedPeople,
  AddDisaster,
  AddImage,
  AddLocation,
  Disaster,
  Filter as DisasterFilter,
  DisasterProjection,
} from "@/types/disaster.model";
import { NotFoundException } from "@/types/exception.model";
import { Paged } from "@/types/util.model";
import { ObjectId } from "mongoose";

export const disasterController = {
  findAll: async (
    filter: DisasterFilter
  ): Promise<Paged<DisasterProjection>> => {
    const disasters = await disasterRepo
      .find({
        type: filter.type,
        subtype: filter.subtype,
        status: filter.status,
        startDate: filter.startDate ? { $gte: filter.startDate } : undefined,
        endDate: filter.endDate ? { $lte: filter.endDate } : undefined,
        "location.geometry":
          filter.point && filter.radius
            ? {
                $geoWithin: {
                  $centerSphere: [filter.point, filter.radius / 6378100],
                },
              }
            : undefined,
      })
      .select("-details")
      .slice("affectedPeople", -1)
      .slice("images", -3);
    const elements = disasters.length;
    return {
      content: disasters
        .map((disaster) => disaster.toObject())
        .slice(filter.page * filter.size, (filter.page + 1) * filter.size),
      size: filter.size,
      number: filter.page,
      totalElements: elements,
      totalPages: Math.ceil(elements / filter.size),
    };
  },

  findAllEarthquakes: async (): Promise<Disaster[]> => {
    const disasters = await disasterRepo
      .find({
        subtype: "EARTHQUAKE",
        "details.aftershockOf": { $exists: false },
      })
      .select("-details")
      .slice("affectedPeople", -1)
      .slice("images", -3);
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

  addImage: async (id: ObjectId, image: AddImage): Promise<Disaster> => {
    const disaster = await disasterRepo.findById(id, { subtype: 1 });
    if (!disaster) {
      throw new NotFoundException("El desastre no se ha encontrado");
    }
    const buffer = Buffer.from(await image.file.arrayBuffer());

    const { sensible, labels } = await detectImage(buffer, disaster.subtype);

    const filename = crypto.randomUUID();
    const url = await uploadFile(filename, image.file.type, buffer, "images");

    const updatedDisaster = await disasterRepo.findOneAndUpdate(
      { _id: id, status: { $ne: "FINISHED" } },
      { $push: { images: { url, sensible, labels, caption: image.caption } } },
      { new: true }
    );
    if (!updatedDisaster) {
      throw new NotFoundException(
        "El desastre no se ha encontrado o ya ha finalizado"
      );
    }
    return updatedDisaster.toObject() satisfies Disaster;
  },

  removeImage: async (id: ObjectId, index: number): Promise<Disaster> => {
    const updatedDisaster = await disasterRepo.findOneAndUpdate(
      { _id: id, status: { $ne: "FINISHED" } },
      { $pull: { images: { index } } },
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
