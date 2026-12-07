import { NextRequest } from "next/server";

const MAX_BODY_BYTES = 64 * 1024;

/* Client IP for rate limiting. Under Hostinger Passenger the front proxy
   appends the real client IP as the LAST x-forwarded-for entry; any
   earlier entries are client-supplied and must not be trusted. */
export function clientIp(request: NextRequest): string {
  const xff = request.headers.get("x-forwarded-for");
  const last = xff?.split(",").pop()?.trim() || "";
  return /^[\d.:a-fA-F]{1,45}$/.test(last) ? last : "direct";
}

export type JsonBody = Record<string, unknown> | "too-large" | "invalid";

/* Streams the request body with a hard byte cap enforced during the read.
   Forged or missing Content-Length headers cannot bypass the limit. */
export async function readJsonBody(request: NextRequest): Promise<JsonBody> {
  try {
    if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES) {
      return "too-large";
    }
    const reader = request.body?.getReader();
    if (!reader) {
      const text = await request.text();
      if (text.length > MAX_BODY_BYTES) return "too-large";
      return safeParse(text);
    }
    const chunks: Uint8Array[] = [];
    let total = 0;
    let tooLarge = false;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.length;
      if (total > MAX_BODY_BYTES) {
        tooLarge = true;
      } else {
        chunks.push(value);
      }
    }
    if (tooLarge) return "too-large";
    const buf = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      buf.set(chunk, offset);
      offset += chunk.length;
    }
    return safeParse(new TextDecoder().decode(buf));
  } catch {
    return "invalid";
  }
}

function safeParse(text: string): JsonBody {
  try {
    const parsed = JSON.parse(text);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : "invalid";
  } catch {
    return "invalid";
  }
}
