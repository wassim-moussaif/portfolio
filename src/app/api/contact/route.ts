import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { PROFILE } from "@/data/portfolio";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160, "Email address is too long."),
  organization: z
    .string()
    .trim()
    .max(120, "Company / Team must be 120 characters or fewer.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2500, "Message must be 2,500 characters or fewer."),
  website: z.string().optional().default(""),
});

const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message ?? "Please check your form fields.",
      },
      { status: 400 }
    );
  }

  const { name, email, organization, message, website } = parsed.data;

  // Honeypot trap: silently accept bot submissions without dispatching email
  if (website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Delivered — thank you for your inquiry.",
    });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: `Rate limit reached. Please wait a few minutes or email ${PROFILE.email} directly.`,
      },
      { status: 429 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error: `Email service is not configured yet. Please reach out directly at ${PROFILE.email}.`,
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const fromAddress =
    process.env.CONTACT_FROM_EMAIL ??
    "Wassim Moussaif Portfolio <onboarding@resend.dev>";
  const toAddress = process.env.CONTACT_TO_EMAIL ?? PROFILE.email;
  const orgLine = organization ? `Organization: ${organization}\n` : "";

  try {
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject: `[Portfolio PFE Inquiry] ${name}${organization ? ` — ${organization}` : ""}`,
      text: `Name: ${name}\nEmail: ${email}\n${orgLine}\nMessage:\n${message}`,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error: `Email dispatch failed. Please write directly to ${PROFILE.email}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: `Delivered — transmitted to ${PROFILE.email}.`,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: `Unexpected dispatch error. Please write directly to ${PROFILE.email}.`,
      },
      { status: 502 }
    );
  }
}
