import { NextResponse } from "next/server";
import { validateContact } from "@/lib/validation";
import { site } from "@/lib/config";

export const runtime = "nodejs";

// Best-effort in-memory rate limit (per server instance). Use an edge/WAF limit in production too.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin) {
    const host = req.headers.get("host");
    try {
      if (new URL(origin).host !== host) return NextResponse.json({ message: "Forbidden." }, { status: 403 });
    } catch {
      return NextResponse.json({ message: "Forbidden." }, { status: 403 });
    }
  }
  if (!(req.headers.get("content-type") ?? "").includes("application/json"))
    return NextResponse.json({ message: "Unsupported request." }, { status: 415 });

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip))
    return NextResponse.json({ message: "Too many submissions. Please wait a few minutes or call us." }, { status: 429 });

  let body: unknown;
  try {
    const text = await req.text();
    if (text.length > 10_000) return NextResponse.json({ message: "Message too large." }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const { errors, clean } = validateContact(body as Record<string, unknown>);
  if (Object.keys(errors).length) return NextResponse.json({ errors, message: "Please fix the highlighted fields." }, { status: 422 });

  // Spam checks: filled honeypot or implausibly fast submission. Pretend success.
  const tooFast = typeof clean.startedAt === "number" && Date.now() - clean.startedAt < 3000;
  if (clean.website || tooFast) return NextResponse.json({ ok: true });

  const hook = process.env.CONTACT_WEBHOOK_URL;
  const lead = {
    site: site.domain,
    receivedAt: new Date().toISOString(),
    name: clean.name,
    email: clean.email,
    category: clean.category,
    message: clean.message,
    consentToContact: true,
  };

  if (!hook) {
    if (process.env.NODE_ENV === "production") {
      console.error("CONTACT_WEBHOOK_URL is not configured; contact form submission was not delivered.");
      return NextResponse.json(
        { message: `The form is temporarily unavailable. Please call ${site.phone.display}.` },
        { status: 503 },
      );
    }
    console.log("[dev] contact lead:", lead);
    return NextResponse.json({ ok: true });
  }

  try {
    const r = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`webhook ${r.status}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("contact delivery failed", e);
    return NextResponse.json({ message: `We couldn't send your inquiry. Please call ${site.phone.display}.` }, { status: 502 });
  }
}
