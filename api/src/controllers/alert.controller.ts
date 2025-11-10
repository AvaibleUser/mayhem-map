import { analyzeText } from "@/integrations/gcp-language";
import { uploadFile } from "@/integrations/gcp-storage";
import { detectSensible } from "@/integrations/gcp-vision";
import { alertRepo } from "@/schemas/alert.repo";
import { AddAlert, AlertModel } from "@/types/alert.model";
import { NotFoundException } from "@/types/exception.model";
import { AddImage } from "@/types/util.model";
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
  const analysis = await analyzeText(alert.content.text);
  console.log(analysis);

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
  const status = await analyzeText(alert.content.text);

  const updatedAlert = await alertRepo.findOneAndUpdate(
    { _id: id, disaster: disasterId },
    { ...alert, status: { ...status, verified: false } },
    { new: true }
  );
  if (!updatedAlert) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  return updatedAlert.toObject();
}

async function addImage(
  disasterId: ObjectId,
  id: ObjectId,
  image: AddImage
): Promise<AlertModel> {
  const exists = await alertRepo.exists({ _id: id, disaster: disasterId });
  if (!exists) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  const buffer = Buffer.from(await image.file.arrayBuffer());

  const { sensible, reasons } = await detectSensible(buffer);
  const filename = crypto.randomUUID();
  const url = await uploadFile(filename, image.file.type, buffer, "images");
  const updateStatus = sensible
    ? {
        "status.sensible": true,
        "status.reason": {
          $concat: ["$status.reason", reasons.join(", ") || ""],
        },
      }
    : {};

  const updatedAlert = await alertRepo.findOneAndUpdate(
    { _id: id, disaster: disasterId },
    {
      $push: { "content.media": { url, caption: image.caption } },
      ...updateStatus,
    },
    { new: true }
  );
  if (!updatedAlert) {
    throw new NotFoundException("El evento no se ha encontrado");
  }
  return updatedAlert.toObject();
}

async function verify(disasterId: ObjectId, id: ObjectId): Promise<AlertModel> {
  const updatedAlert = await alertRepo.findOneAndUpdate(
    { _id: id, disaster: disasterId },
    { "status.verified": true },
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

export const alertController = {
  findAll,
  find,
  add,
  update,
  addImage,
  verify,
  remove,
};
