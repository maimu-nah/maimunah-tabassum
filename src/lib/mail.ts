import nodemailer, { type Transporter } from "nodemailer";
import { profileData } from "@/data/mockData";

export interface ContactEmailInput {
  name: string;
  email?: string;
  message: string;
  topic: "hire" | "hello";
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function createTransporter(): Transporter {
  const host = requireEnv("SMTP_HOST");
  const port = Number(process.env.SMTP_PORT ?? "587");
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid port number.");
  }

  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.trim().toLowerCase() === "true"
    : port === 465;
  const user = requireEnv("SMTP_USER");
  const pass = requireEnv("SMTP_PASS");

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactEmail({
  name,
  email,
  message,
  topic,
}: ContactEmailInput): Promise<void> {
  const transporter = createTransporter();
  const safeName = name.replace(/[\r\n]+/g, " ").trim();
  const from = process.env.MAIL_FROM?.trim() || requireEnv("SMTP_USER");
  const to = process.env.CONTACT_TO_EMAIL?.trim() || profileData.email;
  const subject = topic === "hire"
    ? `Project inquiry from ${safeName}`
    : `Hello from ${safeName}`;

  const textLines = [`Name: ${safeName}`];
  if (email) textLines.push(`Email: ${email}`);
  textLines.push(`Topic: ${topic === "hire" ? "Hire Me" : "Say Hello"}`, "", message);
  const text = textLines.join("\n");

  const htmlLines = [
    `<p><strong>Name:</strong> ${escapeHtml(safeName)}</p>`,
    ...(email ? [`<p><strong>Email:</strong> ${escapeHtml(email)}</p>`] : []),
    `<p><strong>Topic:</strong> ${topic === "hire" ? "Hire Me" : "Say Hello"}</p>`,
    `<hr />`,
    `<p>${escapeHtml(message).replace(/\r?\n/g, "<br />")}</p>`,
  ];

  await transporter.sendMail({
    from,
    to,
    subject,
    text,
    html: htmlLines.join("\n"),
    ...(email ? { replyTo: email } : {}),
  });
}
