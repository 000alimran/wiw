// Free downloads that collect an email through a $0 Lemon Squeezy product.
// checkoutUrl: the product's "Share" checkout link. Leave empty to hide the card.
export type LeadMagnet = {
  id: string;
  title: string;
  dek: string;
  bullets: string[];
  checkoutUrl: string;
  breakdowns: string[]; // breakdown slugs that show this offer
};

export const leadMagnets: LeadMagnet[] = [
  {
    id: "buffett-habits",
    title: "The Buffett Habits checklist",
    dek: "Two printable pages: four habits from his life, one small step for each, and the time math behind them.",
    bullets: ["4 habits, 8 small steps", "$100 a month over 10–40 years (illustrative)", "Sources for every number"],
    checkoutUrl: "",
    breakdowns: ["warren-buffett-secret-was-time"],
  },
];

export const leadMagnetFor = (slug: string) =>
  leadMagnets.find((m) => m.checkoutUrl && m.breakdowns.includes(slug));
