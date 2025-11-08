import { alertRepo } from "@/schemas/alert.repo";
import { AddAlert, AlertModel } from "@/types/alert.model";
import { NotFoundException } from "@/types/exception.model";
import { ObjectId } from "mongoose";

async function findAll(disasterId: ObjectId): Promise<AlertModel[]> {
  const events = await alertRepo.find({ disaster: disasterId });
  return events.map((event) => event.toObject());
}

async function find(
  disasterId: ObjectId,
  alertId: ObjectId
): Promise<AlertModel> {
  const event = await alertRepo.findOne({ _id: alertId, disaster: disasterId });
  if (!event) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  return event.toObject();
}

async function add(disasterId: ObjectId, alert: AddAlert): Promise<AlertModel> {
  const newAlert = await alertRepo.create({
    ...alert,
    disaster: disasterId,
  });
  return newAlert.toObject();
}

async function update(
  disasterId: ObjectId,
  id: ObjectId,
  alert: AddAlert
): Promise<AlertModel> {
  const updatedAlert = await alertRepo.findOneAndUpdate(
    { _id: id, disaster: disasterId },
    alert,
    { new: true }
  );
  if (!updatedAlert) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  return updatedAlert.toObject();
}

async function remove(disasterId: ObjectId, id: ObjectId): Promise<void> {
  await alertRepo.findByIdAndDelete({ _id: id, disaster: disasterId });
}

export const alertController = { findAll, find, add, update, remove };
