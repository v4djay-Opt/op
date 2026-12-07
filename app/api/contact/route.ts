import { NextRequest, NextResponse } from "next/server";
import { clientIp, readJsonBody } from "@/lib/api/request-guard";
import { Resend } from "resend";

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
    if (typeof body.site_url === "string" && body.site_url.trim()) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const str = (v: unknown, max = 300): string =>
      typeof v === "string" ? v.trim().slice(0, max) : "";

    const name = str(body.name, 80);
    const email = str(body.email, 120);
    const phone = str(body.phone, 20);
    const service = str(body.service, 120);
    const message = str(body.message, 2000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!resend) {
      return NextResponse.json(
        { error: "Email service not configured. Please set RESEND_API_KEY." },
        { status: 503 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeService = escapeHtml(service || "Not specified");
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");

    await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: `New Lead: ${safeName} — ${safeService}`,
      replyTo: email,
      html: `
        <h2>New Contact Form Submission</h2>
        <table style="border-collapse: collapse; width: 100%;">
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Name</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${safeName}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Email</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${safeEmail}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Phone</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${safePhone}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd;"><strong>Service</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${safeService}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #ddd; vertical-align: top;"><strong>Message</strong></td><td style="padding: 8px; border: 1px solid #ddd;">${safeMessage}</td></tr>
        </table>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again later." },
      { status: 500 }
    );
  }
}
