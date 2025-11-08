import { disasterRepo } from "@/schemas/disaster.repo";
import { eventRepo } from "@/schemas/event.repo";
import { AddEvent, EventModel } from "@/types/event.model";
import { NotFoundException } from "@/types/exception.model";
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

async function remove(disasterId: ObjectId, id: ObjectId): Promise<void> {
  await eventRepo.findOneAndDelete({ _id: id, disaster: disasterId });
}

export const eventController = { findAll, find, add, update, remove };
