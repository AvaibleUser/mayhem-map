import { uploadFile } from "@/integrations/gcp-storage";
import { disasterRepo } from "@/schemas/disaster.repo";
import { eventRepo } from "@/schemas/event.repo";
import { AddEvent, EventModel } from "@/types/event.model";
import { NotFoundException } from "@/types/exception.model";
import { AddImage } from "@/types/util.model";
import { ObjectId } from "mongoose";

async function findAll(disasterId: ObjectId): Promise<EventModel[]> {
  const events = await eventRepo.find({ disaster: disasterId });
  return events.map((event) => event.toObject());
}

async function find(
  disasterId: ObjectId,
  eventId: ObjectId
): Promise<EventModel> {
  const event = await eventRepo.findOne({ _id: eventId, disaster: disasterId });
  if (!event) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  return event.toObject();
}

async function add(
  disasterId: ObjectId,
  event: AddEvent,
  user: string
): Promise<EventModel> {
  const newEvent = await eventRepo.create({
    ...event,
    disaster: disasterId,
    createdBy: user,
  });
  await disasterRepo.findOneAndUpdate(
    { _id: disasterId, status: "ACTIVE" },
    { status: "MONITORING" }
  );

  return newEvent.toObject();
}

async function update(
  disasterId: ObjectId,
  id: ObjectId,
  event: AddEvent
): Promise<EventModel> {
  const updatedEvent = await eventRepo.findOneAndUpdate(
    { _id: id, disaster: disasterId },
    event,
    { new: true }
  );
  if (!updatedEvent) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  return updatedEvent.toObject() satisfies EventModel;
}

async function addImage(
  disasterId: ObjectId,
  id: ObjectId,
  image: AddImage
): Promise<EventModel> {
  const exists = await eventRepo.exists({ _id: id, disaster: disasterId });
  if (!exists) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  const buffer = Buffer.from(await image.file.arrayBuffer());

  const filename = crypto.randomUUID();
  const url = await uploadFile(filename, image.file.type, buffer, "images");

  const updatedAlert = await eventRepo.findOneAndUpdate(
    { _id: id, disaster: disasterId },
    { $push: { images: { url, caption: image.caption } } },
    { new: true }
  );
  if (!updatedAlert) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  return updatedAlert.toObject();
}

async function removeImage(
  disasterId: ObjectId,
  id: ObjectId,
  index: number
): Promise<EventModel> {
  const event = await eventRepo.findOne({
    _id: id,
    disaster: disasterId,
  });
  if (!event) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  event.images?.splice(index, 1);
  await event.save();
  return event.toObject() satisfies EventModel;
}

async function remove(disasterId: ObjectId, id: ObjectId): Promise<void> {
  await eventRepo.findOneAndDelete({ _id: id, disaster: disasterId });
}

export const eventController = {
  findAll,
  find,
  add,
  update,
  addImage,
  remove,
  removeImage,
};
