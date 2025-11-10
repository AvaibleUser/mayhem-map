import { JWT } from "google-auth-library";

const credentials = process.env.GCP_CREDENTIALS;
if (!credentials) {
  throw new Error("The $GCP_CREDENTIALS environment variable was not found!");
}
const keys = JSON.parse(credentials);

export const authClient = new JWT({
  email: keys.client_email,
  key: keys.private_key,
  scopes: ["https://www.googleapis.com/auth/cloud-platform"],
});
