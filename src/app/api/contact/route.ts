import { NextRequest, NextResponse } from "next/server";
import { PRIMARY_CONTACT_EMAIL } from "@/data/caseFile";
import { CONTACT_PURPOSES, ContactPurpose } from "@/data/contact";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "local";
}

export async function GET() {
  return NextResponse.json(
    { configured: Boolean(process.env.RESEND_API_KEY) },
    { status: 200 }
  );
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: "Email delivery service is not configured on this deployment.",
      },
      { status: 501 }
    );
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many correspondence requests. Please wait a few minutes.",
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot field traps automated spam submissions silently
  const honeypot = typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Invalid submission." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const purpose = typeof body.purpose === "string" ? body.purpose.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid name (2–120 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (!CONTACT_PURPOSES.includes(purpose as ContactPurpose)) {
    return NextResponse.json(
      { ok: false, error: "Please select a valid purpose." },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Message must be between 10 and 3000 characters.",
      },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || PRIMARY_CONTACT_EMAIL;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    "Portfolio Correspondence <onboarding@resend.dev>";

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Case File #001] ${purpose} — from ${name}`,
        text: [
          `NEW CORRESPONDENCE — CASE FILE #001`,
          `From: ${name} <${email}>`,
          `Purpose: ${purpose}`,
          ``,
          `Message:`,
          message,
        ].join("\n"),
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unable to dispatch message right now. Please try email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Network error while sending correspondence.",
      },
      { status: 502 }
    );
  }
}
