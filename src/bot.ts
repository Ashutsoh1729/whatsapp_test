// src/bot.ts
export async function processMessage(text?: string) {
  if (!text) return;

  const msg = text.toLowerCase();

  if (msg === "hi" || msg === "hello") {
    return "👋 Hi! How can I help you?";
  }

  if (msg === "help") {
    return "You can ask about services, pricing, or support.";
  }

  return "Sorry, I didn’t understand that 🤔";
}
