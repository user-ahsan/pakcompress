import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function turnstileKeys() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
  const secretKey = process.env.TURNSTILE_SECRET_KEY || "";
  return { siteKey, secretKey, enabled: Boolean(siteKey && secretKey) };
}

// The home page tool asks this route whether bot protection is on.
// If either key is missing the tool stays open, so a missing secret
// never breaks the site. The server log carries the warning instead.
export async function GET() {
  const { siteKey, enabled } = turnstileKeys();
  if (!enabled) {
    console.warn("Turnstile is not configured, bot protection is off. Set NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY.");
  }
  return NextResponse.json({ enabled, siteKey: enabled ? siteKey : "" });
}

export async function POST(request: Request) {
  const { secretKey, enabled } = turnstileKeys();
  if (!enabled) {
    console.warn("Turnstile verify called without keys configured, letting the request through.");
    return NextResponse.json({ ok: true, skipped: true });
  }
  let token = "";
  try {
    const body = await request.json();
    token = typeof body?.token === "string" ? body.token : "";
  } catch {
    token = "";
  }
  if (!token) {
    return NextResponse.json({ ok: false, error: "Missing verification token." }, { status: 400 });
  }
  const form = new FormData();
  form.append("secret", secretKey);
  form.append("response", token);
  // No remoteip: behind the Cloudflare tunnel the forwarded address can
  // mismatch the visitor address Turnstile saw, and the field is optional.
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form
    });
    const data = await res.json();
    if (data?.success) {
      return NextResponse.json({ ok: true });
    }
    console.warn("Turnstile siteverify rejected:", JSON.stringify(data?.["error-codes"] || []));
    return NextResponse.json({ ok: false, error: "Verification failed. Please try again." }, { status: 403 });
  } catch (err) {
    console.warn("Turnstile siteverify request failed.", err);
    return NextResponse.json({ ok: false, error: "Verification could not be checked. Please try again." }, { status: 502 });
  }
}
