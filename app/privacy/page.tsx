import type { Metadata } from "next";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Wealth in Whispers uses analytics and advertising cookies.",
  alternates: { canonical: "/privacy" },
};

const sections: [string, string[]][] = [
  [
    "What we collect",
    [
      "Wealth in Whispers does not ask you to create an account, and the calculators run in your browser. We do not ask for your name, income, balances or any account numbers.",
      "Like most websites, we use a few third-party tools that set cookies or similar technology to understand how the site is used: which pages are read, how far people scroll, which device and country visits come from, and which link brought them here.",
    ],
  ],
  [
    "The tools we use",
    [
      "Google Analytics (Google LLC) for aggregated traffic and engagement reports.",
      "Microsoft Clarity (Microsoft Corporation) for heatmaps and anonymised session replays that show where pages are confusing. Clarity masks text you type.",
      "Meta Pixel (Meta Platforms, Inc.) to measure visits that come from Facebook and Instagram and, if we advertise, to show our content to people likely to find it useful.",
    ],
  ],
  [
    "Your choices",
    [
      "You can block or delete cookies in your browser settings, use a content blocker, or opt out of Google Analytics with Google's browser add-on. You can manage ad preferences in your Facebook and Instagram settings and through the Digital Advertising Alliance (optout.aboutads.info) or, in Canada, youradchoices.ca.",
      "We do not sell your personal information. We do not knowingly collect information from children under 13.",
    ],
  ],
  [
    "Contact",
    ["Questions about this page can be sent through any of the channels linked in the footer."],
  ],
];

export default function PrivacyPage() {
  return (
    <main>
      <div className="bg-olive-950 text-white">
        <SiteHeader />
        <section className="container py-14 md:py-20">
          <h1 className="max-w-4xl text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">Privacy</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50 sm:text-base">Last updated December 2, 2026.</p>
        </section>
      </div>
      <section className="container max-w-3xl py-14 md:py-20">
        {sections.map(([h, ps]) => (
          <div key={h} className="mb-10">
            <h2 className="text-2xl font-semibold tracking-tight">{h}</h2>
            {ps.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">{p}</p>
            ))}
          </div>
        ))}
      </section>
      <SiteFooter />
    </main>
  );
}
