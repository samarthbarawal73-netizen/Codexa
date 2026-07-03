import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { siteConfig } from "@/config/site";

export const runtime = "nodejs";

/**
 * Validates and forwards contact-form submissions via Resend.
 *
 * Required environment variables (see .env.example):
 *   RESEND_API_KEY   — API key from https://resend.com/api-keys
 *   CONTACT_TO_EMAIL — inbox that should receive submissions
 *   CONTACT_FROM_EMAIL — a verified sending address/domain in Resend
 *
 * Until RESEND_API_KEY is set, this route returns a clear 501 instead of
 * silently failing or pretending to send — so local development and a
 * fresh deploy both fail loudly rather than losing leads quietly.
 */
const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address"),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  projectType: z.string().trim().max(60).optional().or(z.literal("")),
  budget: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a bit more about your project").max(5000),
  /** Honeypot field — real users never fill this in. */
  website: z.string().max(0).optional().or(z.literal("")),
});

// Simple in-memory rate limit per server instance: 5 submissions / 10 min / IP.
// Serverless deployments reset this per instance, so treat it as a soft
// guardrail rather than a hard limit — swap for a durable store (e.g.
// Upstash Redis) if abuse becomes a real problem.
const submissions = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (submissions.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  submissions.set(ip, timestamps);
  return timestamps.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid submission." },
      { status: 400 },
    );
  }

  // Honeypot tripped — pretend success so bots don't learn to adapt.
  if (parsed.data.website) {
    return NextResponse.json({ success: true });
  }

  const { name, email, company, projectType, budget, message } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL ?? siteConfig.contact.email;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !fromEmail) {
    console.error(
      "Contact form: RESEND_API_KEY or CONTACT_FROM_EMAIL is not configured. See .env.example.",
    );
    return NextResponse.json(
      {
        error:
          "The contact form isn't fully configured yet. Please email us directly in the meantime.",
      },
      { status: 501 },
    );
  }

  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: `${siteConfig.name} Website <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject: `New project inquiry — ${name}${company ? ` (${company})` : ""}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company: ${company}` : null,
        projectType ? `Project type: ${projectType}` : null,
        budget ? `Budget: ${budget}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Something went wrong sending your message. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form send failed:", err);
    return NextResponse.json(
      { error: "Something went wrong sending your message. Please try again." },
      { status: 500 },
    );
  }
}
