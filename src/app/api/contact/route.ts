import { sendContactEmail } from "@/lib/mail";

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name: string;
  email?: string;
  message: string;
  topic: "hire" | "hello";
}

function parsePayload(body: unknown): ContactPayload | string {
  if (!body || typeof body !== "object") {
    return "Invalid request body.";
  }

  const { name, email, message, topic } = body as Record<string, unknown>;

  if (topic !== "hire" && topic !== "hello") {
    return "Invalid contact topic.";
  }

  if (typeof name !== "string" || !name.trim()) {
    return "Please enter your name.";
  }
  if (name.trim().length > MAX_NAME_LENGTH) {
    return "Name is too long.";
  }

  if (typeof message !== "string" || !message.trim()) {
    return "Please enter a message.";
  }
  if (message.trim().length > MAX_MESSAGE_LENGTH) {
    return "Message is too long.";
  }

  let normalizedEmail: string | undefined;
  if (email !== undefined && email !== null && email !== "") {
    if (typeof email !== "string") {
      return "Invalid email address.";
    }
    normalizedEmail = email.trim();
    if (
      !normalizedEmail ||
      normalizedEmail.length > MAX_EMAIL_LENGTH ||
      !EMAIL_PATTERN.test(normalizedEmail)
    ) {
      return "Please enter a valid email address.";
    }
  }

  if (topic === "hire" && !normalizedEmail) {
    return "Please enter your email address.";
  }

  return {
    name: name.trim(),
    message: message.trim(),
    topic,
    ...(normalizedEmail ? { email: normalizedEmail } : {}),
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const payload = parsePayload(body);
  if (typeof payload === "string") {
    return Response.json({ error: payload }, { status: 400 });
  }

  try {
    await sendContactEmail(payload);
  } catch (error) {
    console.error(
      "Failed to send contact email:",
      error instanceof Error ? error.message : error
    );
    return Response.json(
      {
        error:
          "Unable to send your message right now. Please try again or email directly.",
      },
      { status: 500 }
    );
  }

  return Response.json({ ok: true });
}
