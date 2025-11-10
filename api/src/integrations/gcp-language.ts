import { authClient } from "@/integrations/gcp-auth";
import { LanguageServiceClient } from "@google-cloud/language";

const client = new LanguageServiceClient({
  projectId: authClient.projectId!,
  credentials: {
    client_email: authClient.email,
    private_key: authClient.key,
  },
});

export async function analyzeText(content: string) {
  const document = { content, type: "PLAIN_TEXT" as const };
  const [moderate] = await client.moderateText({ document });
  const [sentiment] = await client.analyzeSentiment({ document });

  const status = {
    inappropriate: false,
    sensitive: false,
    reason: "",
  };

  const cats = moderate.moderationCategories
    ?.filter(({ confidence }) => (confidence || 0) >= 0.8)
    .map(({ name }) => name?.toLocaleLowerCase());

  if (cats?.length) {
    status.inappropriate = true;
    status.reason = `El contenido se detectó como inapropiado por: ${cats.join(
      ", "
    )}`;
  }
  if (sentiment.documentSentiment) {
    const { score, magnitude } = {
      ...sentiment.documentSentiment,
      score: 0,
      magnitude: 0,
    };

    if ((score < -0.35 && magnitude >= 0.5) || magnitude > 2.5) {
      status.sensitive = true;
    }
  }

  return status;
}
