import { Storage } from "@google-cloud/storage";

const { GCS_BUCKET: bucketName, GCS_ENDPOINT: endpoint } = process.env;
const url = `${endpoint}/${bucketName}/`;

const storage = new Storage({
  projectId: process.env.GCP_PROJECT_ID,
  keyFilename: process.env.GCS_KEY_FILENAME,
});

const bucket = storage.bucket(bucketName!);

export async function uploadFile<T extends ArrayBufferLike>(
  filename: string,
  contentType: string,
  image: Buffer<T>,
  folder: string = ""
) {
  filename = `${folder}/${filename}.${contentType.split("/")[1]}`;
  await bucket.file(filename).save(image, { contentType, public: true });
  return url + filename;
}

export async function removeFile(filename: string): Promise<void> {
  await bucket.file(filename).delete();
}
