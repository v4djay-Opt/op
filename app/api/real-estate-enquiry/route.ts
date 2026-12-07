import { NextRequest, NextResponse } from "next/server";
import { clientIp, readJsonBody } from "@/lib/api/request-guard";
import { Resend } from "resend";
import { BUSINESS_TYPES } from "@/lib/data/real-estate-content";
import { PACKAGE_OPTIONS } from "@/lib/data/real-estate-pricing";

/*
 * Real estate campaign enquiry endpoint.
 * Mirrors the security posture of /api/contact: rate limiting, server-side
 * validation, HTML escaping, honeypot and a duplicate-submission guard.
 */

const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;
const fromEmail = process.env.FROM_EMAIL || "onboarding@resend.dev";
const toEmail = process.env.TO_EMAIL || "hello@optimaxstudio.com";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ── rate limiting: 5 req / minute / ip ── */
const rateMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateMap.size > 5000) rateMap.clear();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
}

/* ── duplicate guard: same phone+package within 10 minutes ── */
const dedupeMap = new Map<string, number>();
const DEDUPE_WINDOW_MS = 10 * 60 * 1000;

function isDuplicate(key: string): boolean {
  const now = Date.now();
  const ts = dedupeMap.get(key);
  if (ts && now - ts < DEDUPE_WINDOW_MS) return true;
  dedupeMap.set(key, now);
  if (dedupeMap.size > 500) dedupeMap.clear();
  return false;
}

const MAX_FIELD = 300;
const MAX_LONG = 2000;
const VALID_PACKAGES = new Set(PACKAGE_OPTIONS.map((o) => o.id));
const VALID_BUSINESS_TYPES = new Set(BUSINESS_TYPES);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(v: unknown, max = MAX_FIELD): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  try {
    const ip = clientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await readJsonBody(request);
    if (body === "too-large") {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }
    if (body === "invalid") {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    /* Honeypot — bots fill this hidden field. Silently accept & drop. */
    if (str(body.site_url)) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const name = str(body.name, 80);
    const phoneDigits = str(body.phone, 20).replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    const businessName = str(body.businessName, 120);
    const businessType = str(body.businessType);
    const packageId = str(body.package);
    const email = str(body.email, 120);
    const city = str(body.city, 80);
    const existingWebsite = str(body.existingWebsite);
    const requirements = str(body.requirements, MAX_LONG);

    if (!name || !phoneDigits || !businessName || !businessType || !packageId) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }
    if (!/^\d{10}$/.test(phoneDigits)) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit mobile number." },
        { status: 400 }
      );
    }
    if (email && !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }
    if (!VALID_BUSINESS_TYPES.has(businessType) || !VALID_PACKAGES.has(packageId)) {
      return NextResponse.json({ error: "Invalid selection." }, { status: 400 });
    }
    if (existingWebsite && !/^https?:\/\//i.test(existingWebsite) && existingWebsite.includes(" ")) {
      return NextResponse.json(
        { error: "Please provide a valid website URL." },
        { status: 400 }
      );
    }

    if (isDuplicate(`${phoneDigits}|${packageId}`)) {
      return NextResponse.json(
        { error: "We have already received your enquiry. Our team will reach out shortly." },
        { status: 409 }
      );
    }

    if (!resend) {
      return NextResponse.json(
        { error: "Email service not configured. Please set RESEND_API_KEY." },
        { status: 503 }
      );
    }

    const attr = (body.attribution ?? {}) as Record<string, unknown>;
    const row = (label: string, value: string) =>
      `<tr><td style="padding:8px;border:1px solid #ddd;"><strong>${label}</strong></td><td style="padding:8px;border:1px solid #ddd;">${escapeHtml(value) || "—"}</td></tr>`;
    const packageName = PACKAGE_OPTIONS.find((o) => o.id === packageId)?.label ?? packageId;

    await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: `Real Estate Lead: ${escapeHtml(name)} — ${escapeHtml(packageName)}`,
      ...(email ? { replyTo: email } : {}),
      html: `
        <h2>New Real Estate Campaign Enquiry</h2>
        <table style="border-collapse:collapse;width:100%;">
          ${row("Name", name)}
          ${row("Mobile", phoneDigits)}
          ${row("Business Name", businessName)}
          ${row("Business Type", businessType)}
          ${row("Preferred Package", packageName)}
          ${row("Email", email)}
          ${row("City", city)}
          ${row("Existing Website", existingWebsite)}
          ${row("Requirements", requirements)}
          ${row("CTA Source", str(attr.ctaSource))}
        </table>
        <h3>Campaign Attribution</h3>
        <table style="border-collapse:collapse;width:100%;">
          ${row("UTM Source", str(attr.utmSource, 200))}
          ${row("UTM Medium", str(attr.utmMedium, 200))}
          ${row("UTM Campaign", str(attr.utmCampaign, 200))}
          ${row("UTM Content", str(attr.utmContent, 200))}
          ${row("UTM Term", str(attr.utmTerm, 200))}
          ${row("GCLID", str(attr.gclid, 200))}
          ${row("FBCLID", str(attr.fbclid, 200))}
          ${row("Landing Page", str(attr.landingPage, 500))}
          ${row("Referrer", str(attr.referrer, 500))}
        </table>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Real estate enquiry error:", error);
    return NextResponse.json(
      { error: "Failed to submit enquiry. Please try again later." },
      { status: 500 }
    );
  }
}
