"use client";

import Script from "next/script";
import { Check, Download } from "lucide-react";
import { useEffect, useState } from "react";

import type { LeadMagnet } from "@/lib/leadMagnets";

type LemonEvent = { event: string; data?: { id?: string | number; attributes?: { total?: number; currency?: string } } };
declare global {
  interface Window {
    LemonSqueezy?: { Setup: (o: { eventHandler: (e: LemonEvent) => void }) => void; Refresh: () => void };
    createLemonSqueezy?: () => void;
    gtag?: (...args: unknown[]) => void;
  }
}

const cookie = (name: string) =>
  typeof document === "undefined" ? "" : decodeURIComponent(document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1] ?? "");

export default function LeadMagnetCard({ magnet }: { magnet: LeadMagnet }) {
  const [done, setDone] = useState(false);
  const [href, setHref] = useState(magnet.checkoutUrl);

  // Pass Meta browser ids through checkout so the server-side (CAPI) event matches this visitor.
  useEffect(() => {
    const u = new URL(magnet.checkoutUrl);
    u.searchParams.set("embed", "1");
    u.searchParams.set("media", "0");
    u.searchParams.set("checkout[custom][magnet]", magnet.id);
    const fbp = cookie("_fbp");
    let fbc = cookie("_fbc");
    const fbclid = new URLSearchParams(window.location.search).get("fbclid");
    if (!fbc && fbclid) fbc = `fb.1.${Date.now()}.${fbclid}`;
    if (fbp) u.searchParams.set("checkout[custom][fbp]", fbp);
    if (fbc) u.searchParams.set("checkout[custom][fbc]", fbc);
    u.searchParams.set("checkout[custom][page]", window.location.pathname);
    setHref(u.toString());
  }, [magnet]);

  const setup = () => {
    window.createLemonSqueezy?.();
    window.LemonSqueezy?.Setup({
      eventHandler: (e) => {
        if (e.event !== "Checkout.Success") return;
        const orderId = String(e.data?.id ?? "");
        // Same event_id as the server webhook, so Meta counts it once.
        window.fbq?.("track", "Lead", { content_name: magnet.id }, { eventID: `ls-order-${orderId}` });
        window.gtag?.("event", "generate_lead", { lead_source: magnet.id });
        setDone(true);
      },
    });
    window.LemonSqueezy?.Refresh();
  };

  return (
    <div className="mt-10 overflow-hidden rounded-2xl bg-olive-950 text-white">
      <Script src="https://app.lemonsqueezy.com/js/lemon.js" strategy="lazyOnload" onLoad={setup} />
      <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[1.3fr_.7fr] md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-limebrand">Free download</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{magnet.title}</h3>
          <p className="mt-2 text-sm leading-6 text-white/60">{magnet.dek}</p>
          <ul className="mt-4 grid gap-1.5 text-sm text-white/75">
            {magnet.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <Check className="size-4 text-limebrand" /> {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-2">
          {done ? (
            <p className="rounded-xl bg-white/5 p-4 text-sm leading-6 text-white/80">
              Done. The download link is on the confirmation screen and in your inbox.
            </p>
          ) : (
            <a
              href={href}
              className="lemonsqueezy-button inline-flex h-12 items-center justify-center gap-2 rounded-md bg-limebrand px-5 text-sm font-semibold text-olive-950 transition hover:bg-limebrand-soft"
            >
              <Download className="size-4" /> Send me the checklist
            </a>
          )}
          <p className="text-xs leading-5 text-white/40">Free. Enter your email, no card needed. Unsubscribe any time.</p>
        </div>
      </div>
    </div>
  );
}
