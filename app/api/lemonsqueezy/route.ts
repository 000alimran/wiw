import crypto from "node:crypto";
import { NextResponse } from "next/server";

import { META_PIXEL_ID } from "@/components/Analytics";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const GRAPH_VERSION = process.env.META_GRAPH_VERSION || "v26.0";
const sha256 = (v: string) => crypto.createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

/**
 * Lemon Squeezy webhook -> Meta Conversions API.
 * $0 orders (free downloads) are sent as Lead, paid orders as Purchase.
 * Needs env vars on the server: LEMONSQUEEZY_WEBHOOK_SECRET, META_CAPI_TOKEN
 * (optional: META_TEST_EVENT_CODE while testing in Events Manager).
 */
export async function POST(req: Request) {
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
  const raw = await req.text();
  if (!secret) return NextResponse.json({ ok: false, error: "webhook secret not configured" }, { status: 500 });

  const sig = Buffer.from(req.headers.get("x-signature") || "", "utf8");
  const digest = Buffer.from(crypto.createHmac("sha256", secret).update(raw).digest("hex"), "utf8");
  if (sig.length !== digest.length || !crypto.timingSafeEqual(sig, digest)) {
    return NextResponse.json({ ok: false, error: "bad signature" }, { status: 401 });
  }

  const body = JSON.parse(raw);
  if (body?.meta?.event_name !== "order_created") return NextResponse.json({ ok: true, skipped: body?.meta?.event_name });

  const token = process.env.META_CAPI_TOKEN;
  if (!token) return NextResponse.json({ ok: true, skipped: "no META_CAPI_TOKEN" });

  const order = body.data;
  const a = order?.attributes ?? {};
  const custom = body.meta?.custom_data ?? {};
  const isFree = Number(a.total ?? 0) === 0;
  const userData: Record<string, unknown> = {};
  if (a.user_email) userData.em = [sha256(String(a.user_email))];
  if (a.user_name) {
    const [fn, ...rest] = String(a.user_name).split(" ");
    userData.fn = [sha256(fn)];
    if (rest.length) userData.ln = [sha256(rest.join(" "))];
  }
  if (a.customer_id) userData.external_id = [sha256(String(a.customer_id))];
  if (custom.fbp) userData.fbp = custom.fbp;
  if (custom.fbc) userData.fbc = custom.fbc;

  const event = {
    event_name: isFree ? "Lead" : "Purchase",
    event_time: Math.floor(new Date(a.created_at || Date.now()).getTime() / 1000),
    event_id: `ls-order-${order?.id}`,
    action_source: "website",
    event_source_url: `https://wealthinwhisper.com${custom.page || "/"}`,
    user_data: userData,
    custom_data: {
      content_name: custom.magnet || a.first_order_item?.product_name || "order",
      ...(isFree ? {} : { value: Number(a.total) / 100, currency: a.currency || "USD" }),
    },
  };

  const payload: Record<string, unknown> = { data: [event] };
  if (process.env.META_TEST_EVENT_CODE) payload.test_event_code = process.env.META_TEST_EVENT_CODE;

  const res = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${META_PIXEL_ID}/events?access_token=${token}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) console.error("Meta CAPI error", res.status, out);
  return NextResponse.json({ ok: res.ok, event: event.event_name, meta: res.ok ? out : undefined });
}
