import { NextResponse } from "next/server";

const MAX_BODY_BYTES = 20_000;
const DEFAULT_WEBHOOK_TIMEOUT_MS = 8_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type LeadPayload = {
  name: string;
  email: string;
  phone: string;
  "agency-size": string;
  "lead-volume": string;
  crm: string;
  pain: string;
  consent: "true";
};

type ValidationResult =
  | { ok: true; payload: LeadPayload }
  | { ok: false; errors: string[] };

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 10;

function readString(source: Record<string, unknown>, key: string, maxLength: number) {
  const value = source[key];
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function validateLeadPayload(rawPayload: unknown): ValidationResult {
  if (!rawPayload || typeof rawPayload !== "object" || Array.isArray(rawPayload)) {
    return { ok: false, errors: ["Payload must be an object"] };
  }

  const source = rawPayload as Record<string, unknown>;
  const consent = source.consent === true || source.consent === "true" || source.consent === "on";
  const payload: LeadPayload = {
    name: readString(source, "name", 160),
    email: readString(source, "email", 200).toLowerCase(),
    phone: readString(source, "phone", 80),
    "agency-size": readString(source, "agency-size", 80),
    "lead-volume": readString(source, "lead-volume", 80),
    crm: readString(source, "crm", 160),
    pain: readString(source, "pain", 2_000),
    consent: "true"
  };

  const errors = [
    !payload.name && "Name is required",
    !EMAIL_PATTERN.test(payload.email) && "A valid email is required",
    !payload.phone && "Phone or WhatsApp is required",
    !payload["agency-size"] && "Agency size is required",
    !payload["lead-volume"] && "Monthly lead volume is required",
    !payload.pain && "Operational bottleneck is required",
    !consent && "Consent is required"
  ].filter(Boolean) as string[];

  return errors.length ? { ok: false, errors } : { ok: true, payload };
}

function getWebhookTimeout() {
  const configuredTimeout = Number(process.env.LEAD_WEBHOOK_TIMEOUT_MS);
  return Number.isFinite(configuredTimeout) && configuredTimeout > 0
    ? configuredTimeout
    : DEFAULT_WEBHOOK_TIMEOUT_MS;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "Payload too large" }, { status: 413 });
  }

  let rawPayload: unknown;

  try {
    rawPayload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const validation = validateLeadPayload(rawPayload);
  if (!validation.ok) {
    return NextResponse.json({ ok: false, errors: validation.errors }, { status: 400 });
  }

  const enrichedPayload = {
    ...validation.payload,
    source: "veloriq",
    sourceUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://veloriq.vercel.app",
    receivedAt: new Date().toISOString()
  };

  if (process.env.LEAD_WEBHOOK_URL) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), getWebhookTimeout());

    try {
      const response = await fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.LEAD_WEBHOOK_SECRET
            ? { Authorization: `Bearer ${process.env.LEAD_WEBHOOK_SECRET}` }
            : {})
        },
        body: JSON.stringify(enrichedPayload),
        cache: "no-store",
        signal: controller.signal
      });

      if (!response.ok) {
        return NextResponse.json({ ok: false, error: "Webhook rejected lead" }, { status: 502 });
      }
    } catch {
      return NextResponse.json({ ok: false, error: "Webhook delivery failed" }, { status: 502 });
    } finally {
      clearTimeout(timeout);
    }
  }

  return NextResponse.json({
    ok: true,
    mode: process.env.LEAD_WEBHOOK_URL ? "webhook" : "local-preview"
  });
}
