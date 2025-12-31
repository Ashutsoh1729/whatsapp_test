// src/webhook.ts
import { sendMessage } from "./whatsapp";
import { processMessage } from "./bot";

export async function handleWebhook(req: Request) {
  const body: any = await req.json();

  const entry = body.entry?.[0];
  const change = entry?.changes?.[0];
  const message = change?.value?.messages?.[0];

  if (!message) return new Response("OK");

  const from = message.from;
  const text = message.text?.body;

  const reply = await processMessage(text);

  if (reply) {
    await sendMessage(from, reply);
  }

  return new Response("OK");
}

// src/webhook.ts
export function verifyWebhook(req: Request) {
  const url = new URL(req.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === process.env.VERIFY_TOKEN) {
    return new Response(challenge, { status: 200 });
  }

  return new Response("Forbidden", { status: 403 });
}
