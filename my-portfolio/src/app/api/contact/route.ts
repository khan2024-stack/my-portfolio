import { NextResponse } from "next/server";

/**
 * Contact form endpoint — sends the message by email through Resend, so it
 * does not depend on a Gmail OAuth token that can expire.
 *
 * Needs ONE secret, set in Vercel → Settings → Environment Variables:
 *   RESEND_API_KEY   (from resend.com, free tier is plenty)
 * Optional:
 *   CONTACT_TO       where messages go (default: the inbox below)
 *   CONTACT_FROM     sender, e.g. "Portfolio <hello@your-domain>" once the
 *                    domain is verified in Resend. The default sender can
 *                    only deliver to the Resend account's own address.
 *
 * Without the key it answers 503 "not_configured" and the form falls back
 * to EmailJS, so nothing breaks while this is being set up.
 */
export const runtime = "nodejs";

const INBOX = "connect.sajjadaie@gmail.com";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Light per-instance throttle: 1 message / 20 s / IP. (Serverless instances
// are short-lived, so this is a speed bump, not a guarantee — the honeypot
// and validation do the heavier lifting.)
const lastSeen = new Map<string, number>();
const THROTTLE_MS = 20_000;
/** A real message is a few kilobytes; anything far bigger is not one. */
const MAX_BODY_BYTES = 16_000;
/** Line breaks and control characters never belong in a name or subject. */
const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "too_large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "too_large" }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Honeypot: pretend success so bots learn nothing.
  if (String(body.company ?? "").trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = oneLine(String(body.name ?? "")).slice(0, 120);
  const email = oneLine(String(body.email ?? "")).slice(0, 200);
  const message = String(body.message ?? "").trim().slice(0, 5000);

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json({ error: "invalid" }, { status: 422 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "?";
  const now = Date.now();
  if (now - (lastSeen.get(ip) ?? 0) < THROTTLE_MS) {
    return NextResponse.json({ error: "too_soon" }, { status: 429, headers: { "Retry-After": "20" } });
  }
  // Forget old entries so the list cannot grow without end.
  if (lastSeen.size > 500) {
    for (const [k, t] of lastSeen) if (now - t > THROTTLE_MS) lastSeen.delete(k);
  }
  lastSeen.set(ip, now);

  const to = process.env.CONTACT_TO ?? INBOX;
  const from = process.env.CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>";

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      // Give up after 8 seconds so the visitor is never left waiting.
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
      }),
    });
    if (!r.ok) {
      const detail = (await r.text()).slice(0, 200);
      console.error("[contact] Resend rejected:", r.status, detail);
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[contact] Resend unreachable:", e);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
