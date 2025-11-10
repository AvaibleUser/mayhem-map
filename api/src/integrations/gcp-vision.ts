import { authClient } from "@/integrations/gcp-auth";
import { Subtype } from "@/types/disaster.model";
import { PreconditionFailedException } from "@/types/exception.model";
import { ImageAnnotatorClient } from "@google-cloud/vision";

const keywords: Record<Subtype, string[]> = {
  EARTHQUAKE: [
    "building",
    "collapse",
    "rubble",
    "earthquake",
    "destruction",
    "debris",
  ],
  FLOOD: ["flood", "water", "river", "rain", "storm", "flooded"],
  FOREST_FIRE: ["fire", "flame", "smoke", "forest", "burning", "wildfire"],
  WAR: [
    "military",
    "soldier",
    "tank",
    "gun",
    "weapon",
    "explosion",
    "conflict",
    "battle",
    "cannon",
    "combar vehicle",
  ],
  GENOCIDE: [
    "crowd",
    "protest",
    "violence",
    "demonstration",
    "conflict",
    "collapse",
  ],
  HUMAN_RIGHTS_VIOLATION: ["violence", "crime", "terrorism", "attack"],
  FAMINE: ["malnutrition", "poverty", "hunger", "thin", "emaciated"],
};

const client = new ImageAnnotatorClient({
  projectId: authClient.projectId!,
  credentials: {
    client_email: authClient.email,
    private_key: authClient.key,
  },
});

export async function detectSensible<T extends ArrayBufferLike>(
  image: Buffer<T>
) {
  const [safeResult] = await client.safeSearchDetection(image);
  const sensible =
    Object.values(safeResult.safeSearchAnnotation!).reduce(
      (acc, safety, _, arr) => (acc += safety / arr.length),
      0
    ) >= 0.5;
  const reasons = Object.entries(safeResult.safeSearchAnnotation!)
    .filter(([, score]) => score >= 0.5)
    .map(([reason]) => reason);

  return { sensible, reasons };
}

export async function detectImage<T extends ArrayBufferLike>(
  image: Buffer<T>,
  subtype: Subtype
) {
  const { sensible } = await detectSensible(image);

  const [labelResult] = await client.labelDetection(image);
  const labels = labelResult
    .labelAnnotations!.filter((label) => label.score! >= 0.5)
    .map((label) => label.description?.toLocaleLowerCase()!);

  if (!labels.some((label) => keywords[subtype].includes(label))) {
    throw new PreconditionFailedException(
      "La imagen no coincide con el desastre"
    );
  }

  return { sensible, labels };
}
