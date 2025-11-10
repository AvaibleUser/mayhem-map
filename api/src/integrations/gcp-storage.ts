import { authClient } from "@/integrations/gcp-auth";
import { Storage } from "@google-cloud/storage";

const { GCS_BUCKET: bucketName, GCS_ENDPOINT: endpoint } = process.env;
const url = `${endpoint}/${bucketName}/`;

const storage = new Storage({
  projectId: authClient.projectId!,
  credentials: {
    client_email: authClient.email,
    private_key: authClient.key,
  },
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
  await bucket.file(filename.split(url)[1]).delete();
}
