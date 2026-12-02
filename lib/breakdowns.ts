// Business breakdowns. Each entry is a page at /breakdowns/<slug> and usually pairs with a short video.
// Every number must come from a cited source.

export type Breakdown = {
  slug: string;
  title: string;
  company: string;
  date: string; // ISO publish date
  dek: string; // one-line summary (also the meta description)
  youtubeId?: string; // YouTube Shorts/video id
  keyNumbers: { label: string; value: string }[];
  sections: { heading: string; body: string[] }[];
  takeaway: string;
  chart?: { title: string; note?: string; bars: { label: string; value: number; display: string; tone?: "good" | "bad" | "mut" }[] };
  sources: { title: string; url: string }[];
};

const anthropicSources = [
  { title: "Why Anthropic Stock Is Up (and Down) Today — Nasdaq / The Motley Fool", url: "https://www.nasdaq.com/articles/why-anthropic-stock-and-down-today" },
  { title: "Anthropic prices initial public offering — Anthropic", url: "https://www.anthropic.com/news/anthropic-prices-initial-public-offering" },
  { title: "Anthropic amended S-1: $17B Q3 revenue — Idlen", url: "https://www.idlen.io/news/anthropic-amended-s1-q3-2026-17-billion-revenue-compute-claude-developers/" },
  { title: "Anthropic S-1 breakdown — Kepler", url: "https://kepler.ai/research/financial/s1-anthropic/" },
  { title: "Anthropic's amended S-1 — Digital Applied", url: "https://www.digitalapplied.com/blog/anthropic-s1-amendment-api-customers" },
];

export const breakdowns: Breakdown[] = [
  {
    slug: "warren-buffett-secret-was-time",
    title: "Warren Buffett (1930–2026): his skill was investing. His secret was time.",
    company: "Berkshire Hathaway",
    date: "2026-12-02",
    youtubeId: "cDnXBp3hhJY",
    dek: "Warren Buffett died on December 1, 2026, at 96. The most useful number from his life is not his fortune. It is how long he kept compounding it.",
    keyNumbers: [
      { label: "His first stock, at age 11 (1942)", value: "$114.75" },
      { label: "His Omaha house, bought in 1958", value: "$31,500" },
      { label: "Berkshire vs S&P 500, a year, 1965–2025", value: "19.7% vs 10.5%" },
      { label: "Of his $84.5B (2020) earned after 65", value: "$81.5B" },
    ],
    sections: [
      {
        heading: "Short answer",
        body: [
          "Buffett was an exceptional investor, but the reason his fortune became so large is that he kept compounding it for more than 80 years. In Morgan Housel's numbers from The Psychology of Money, $81.5 billion of Buffett's $84.5 billion net worth at the time came after his 65th birthday.",
        ],
      },
      {
        heading: "A modest start",
        body: [
          "Buffett bought his first stock at 11. In 1958 he bought a house in Omaha for $31,500, which he later called his first and only home, and he lived there until his death.",
          "In 1965 he took control of Berkshire Hathaway, then a struggling New England textile mill. He turned it into a conglomerate worth about $1 trillion.",
        ],
      },
      {
        heading: "What compounding did",
        body: [
          "From 1965 to 2025, Berkshire's market value per share grew by 19.7% a year, against 10.5% for the S&P 500 with dividends, according to the company's own shareholder letter. Roughly double the rate, for 60 years, is how $100 becomes millions instead of thousands.",
          "The rate matters. The length matters more. Had Buffett stopped at 65, almost all of the fortune people know him for would never have existed.",
        ],
      },
      {
        heading: "His advice for most people",
        body: [
          "Buffett did not tell ordinary investors to copy him. For most people, he repeatedly said, a low-cost index fund that owns the whole market is the sensible way to own stocks, held for a long time and left alone.",
        ],
      },
      {
        heading: "Where the money goes",
        body: [
          "Buffett pledged to give away more than 99% of his wealth, much of it through the Gates Foundation and his family's foundations. He kept the house, the habits and the long horizon.",
        ],
      },
    ],
    takeaway: "Which Buffett habit would you keep: start early, keep one home, use index funds, or give it away? This is education, not financial advice.",
    chart: { title: "Average yearly gain, 1965–2025", note: "Berkshire per-share market value vs S&P 500 with dividends.", bars: [{ label: "Berkshire Hathaway", value: 19.7, display: "19.7%", tone: "good" }, { label: "S&P 500", value: 10.5, display: "10.5%", tone: "mut" }] },
    sources: [
      { title: "Warren Buffett, legendary investor and philanthropist, dies at 96 — ABC News", url: "https://abcnews.com/US/warren-buffett-legendary-investor-philanthropist-dies-age-96/story?id=138581758" },
      { title: "Warren Buffett, 'The Rock Star of Capitalism,' dies — TIME", url: "https://time.com/article/2026/12/02/warren-buffett-dies/" },
      { title: "Buffett bought his first stock at 11 — WOWT", url: "https://www.wowt.com/2026/12/01/warren-buffett-longtime-berkshire-hathaway-chairman-ceo-dies/" },
      { title: "Buffett's 'first and only home', bought in 1958 — Yahoo Finance", url: "https://finance.yahoo.com/news/billionaire-warren-buffett-made-killing-110000276.html" },
      { title: "Berkshire 19.7% vs S&P 500 10.5%, 1965–2025 — The Motley Fool", url: "https://www.fool.com/investing/2026/01/09/warren-buffett-stock-99-outperformed-sp-500-1965/" },
      { title: "How Warren Buffett amassed his fortune (Psychology of Money excerpt) — Morgan Housel", url: "https://csq.com/2020/08/how-warren-buffet-amassed-his-fortune/" },
    ],
  },
  {
    slug: "five-animals-five-money-habits",
    title: "Five animals, five money habits. One of them is a myth.",
    company: "Money habits",
    date: "2026-11-28",
    dek: "The shark, falcon, bison, fox and ant posters are everywhere. Here is what each one actually says about money, what the numbers look like, and which animal story does not hold up.",
    youtubeId: "39MVTTSpIUk",
    keyNumbers: [
      { label: "Average US card balance (TransUnion)", value: "$6,678" },
      { label: "Interest on it, per month, at 22.36%", value: "≈ $124" },
      { label: "$10 a day, for one year", value: "$3,650" },
      { label: "Animal stories that are mostly folklore", value: "1 of 5" },
    ],
    sections: [
      {
        heading: "Short answer",
        body: [
          "Each animal stands for one money habit: keep learning (shark), finish one goal at a time (falcon), look at the hard numbers early (bison), pair effort with a plan (fox) and stay consistent (ant). The biology behind the bison story is the weak one. The money math behind all five is not.",
        ],
      },
      {
        heading: "1. The shark: income needs movement",
        body: [
          "Some sharks really do have to keep swimming to breathe. Great white, mako and whale sharks are 'obligate ram ventilators': water only passes over their gills while they move. Many others, such as nurse sharks, can rest on the seabed and pump water with their cheek muscles.",
          "Income behaves a lot like the first group. Skills that stop growing tend to be paid like skills that stopped growing. The habit is not working more hours; it is keeping the skill that earns the money in motion.",
        ],
      },
      {
        heading: "2. The falcon: one target at a time",
        body: [
          "A falcon picks one target. Money goals work better that way too: one goal funded to the finish shows progress you can see, while five goals funded a little at a time can all stall at 20%. Which goal comes first is a personal decision; the point is that there is a first one.",
        ],
      },
      {
        heading: "3. The bison: look at the storm early",
        body: [
          "For most households, the storm is the card statement. TransUnion puts the average card balance per borrower at $6,678, and the Federal Reserve reports 22.36% as the average rate on card accounts that are charged interest. Together that is about $124 a month in interest alone (our math), money that does not reduce the balance.",
          "Looking early is the cheap part: the statement already shows your balance, your rate and a minimum payment warning box. We break the whole thing down in the card balance article linked below.",
        ],
      },
      {
        heading: "4. The fox: effort plus a plan",
        body: [
          "Hard work without a direction mostly produces tiredness. The fox habit is checking that effort points somewhere: a skill that is in demand, a role with a next step, a price that reflects the value. A raise you never ask for is money you never see.",
        ],
      },
      {
        heading: "5. The ant: small and boring, every day",
        body: [
          "Ten dollars a day is $3,650 a year (our math). The amount matters less than the fact that it happens without a decision every morning; automation does most of the work that motivation is supposed to do.",
        ],
      },
      {
        heading: "The myth",
        body: [
          "The popular line says bison deliberately run into storms to get through them faster. Snopes rates that claim a 'mixture': observers, going back to 19th-century rancher Charles Goodnight, describe bison facing into a storm more than marching through it. The National Park Service says bison turn toward winter storms, hunker down and wait for them to pass.",
          "So the poster version is mostly folklore. The money version still works: face the number instead of turning away from it.",
        ],
      },
    ],
    takeaway: "Which of the five are you missing? Pick one habit, not five. This is education, not financial advice.",
    sources: [
      { title: "Do Sharks Really Die if They Stop Swimming? — Encyclopaedia Britannica", url: "https://www.britannica.com/story/do-sharks-really-die-if-they-stop-swimming" },
      { title: "Must Sharks Keep Swimming to Stay Alive? — Live Science", url: "https://www.livescience.com/34777-sharks-keep-swimming-or-die.html" },
      { title: "Fact check: Do bison walk through blizzards? — Snopes", url: "https://www.snopes.com/fact-check/bison-walk-through-blizzards/" },
      { title: "Bison Bellows: winter adaptations — National Park Service", url: "https://www.nps.gov/articles/bison-bellows-12-31-15.htm" },
      { title: "Q3 2026 Credit Industry Insights Report — TransUnion", url: "https://www.transunion.com/lp/consumer-credit-insights" },
      { title: "G.19 Consumer Credit, release of November 6, 2026 — Federal Reserve Board", url: "https://www.federalreserve.gov/releases/g19/20261106/g19.pdf" },
      { title: "The average card balance is $6,678. Here's what it costs. — Wealth in Whispers", url: "https://wealthinwhisper.com/breakdowns/average-credit-card-balance-6678-real-cost" },
      { title: "Animal icons in the video — game-icons.net (CC BY 3.0)", url: "https://game-icons.net/" },
    ],
  },
  {
    slug: "average-credit-card-balance-6678-real-cost",
    youtubeId: "jEbQGKPBP1M",
    title: "The average card balance is $6,678. Here's what it costs.",
    company: "US credit cards",
    date: "2026-11-28",
    dek: "Card debt hit a record $1.285 trillion while late payments fell. At today's rates, the average balance costs about $124 a month in interest alone, and only one number on your statement tells you what yours costs.",
    keyNumbers: [
      { label: "US card balances, Q3 2026", value: "$1.285T" },
      { label: "Average balance per borrower", value: "$6,678" },
      { label: "Rate on accounts charged interest", value: "22.36%" },
      { label: "Interest on that balance, per month", value: "≈ $124" },
    ],
    sections: [
      {
        heading: "Short answer",
        body: [
          "On the average card balance of $6,678, at the 22.36% rate banks charge on accounts that pay interest, the interest alone is about $124 a month, roughly $4 a day and nearly $1,500 a year (our math). That payment does not reduce the balance at all. To find your own number, multiply your balance by your rate and divide by 12.",
        ],
      },
      {
        heading: "The record",
        body: [
          "On November 10, 2026, the Federal Reserve Bank of New York reported that Americans owe $1.285 trillion on credit cards, the highest figure in the report's history. Balances rose $22 billion in the third quarter and $52 billion over the year.",
          "All household debt together stood at $19.105 trillion, so cards are under 7% of it (our math). They are by far the most expensive slice. And the timing matters: the third quarter ends in September, so holiday shopping, travel and Black Friday are not in that number yet.",
        ],
      },
      {
        heading: "One person, one rate",
        body: [
          "TransUnion counts 178 million Americans carrying a card balance, and puts the average balance per borrower at $6,678, up from $6,523 a year earlier. That is $155 more, a little over 2% (our math).",
          "The Federal Reserve's G.19 release publishes two card rates. Across all accounts it is 21.19%, but that includes people who pay in full every month and never see interest. On accounts that are actually charged interest, the rate is 22.36%. If you carry a balance, the second number is the one that applies to you. In 2021 the same measure was 16.45%, which on the same balance is about $92 a month, or about $33 a month less than today (our math).",
        ],
      },
      {
        heading: "The payment trap",
        body: [
          "Pay $125 a month on $6,678 at 22.36% and about $124 of the first payment is interest; only about 57 cents reaches the debt. With no new spending, clearing the card takes more than 24 years and costs about $29,860 in interest (our math).",
          "The payment changes everything. At $150 a month: about 8 years and $7,700 of interest. At $200: almost four and a half years and about $3,900. At $300: two and a half years and about $2,000 (our math, fixed payment, fixed rate, no new purchases).",
        ],
      },
      {
        heading: "What December adds",
        body: [
          "Put $1,000 of holiday spending on the same card and keep paying $200 a month: the payoff stretches by 16 months and costs about $2,000 more in interest (our math). A thousand dollars of gifts ends up costing about three thousand, spread over almost six years.",
          "Most cards also work out interest daily on that day's balance. If you pay the full statement balance every month, new purchases usually carry no interest until the due date: that is the grace period. Once you carry a balance from one month to the next, the grace period typically disappears, and a new purchase can start costing interest the day you make it. Check your own card agreement for the exact terms.",
        ],
      },
      {
        heading: "Record debt, fewer bad balances",
        body: [
          "In the same New York Fed report, the share of card balances moving into serious delinquency (90+ days past due) fell from 7.05% a year earlier to 6.87%. TransUnion sees the same direction: the share of card dollars 90+ days late fell from 2.05% to 1.99%.",
          "Two things explain it. A record in dollars is not a record in pain: prices, paychecks and the number of cardholders all grow, so the total almost always drifts up. And the average hides a split: TransUnion's share of borrowers 90+ days behind rose from 2.37% to 2.50%. More people are in trouble, holding a smaller slice of the money. One reading, which is our interpretation rather than a finding of either report: households with room in their budgets carry bigger balances and pay on time, while a growing group with smaller balances is slipping.",
        ],
      },
      {
        heading: "The box on your statement",
        body: [
          "Under Regulation Z (the Truth in Lending rules), US card statements carry a minimum payment warning. It shows, for your actual balance and rate, how long paying only the minimum would take and what it would cost in total, and in most cases what you would need to pay each month to be done in three years. It is the most honest number a lender is required to show you.",
        ],
      },
    ],
    takeaway: "$1.285 trillion belongs to the country. $6,678 is the average behind it. Your balance times your rate, divided by 12, is the one that might be yours. This is education, not financial advice.",
    chart: {
      title: "Years to clear $6,678 at 22.36%, by monthly payment",
      note: "Our math: fixed payment, fixed rate, no new purchases.",
      bars: [
        { label: "$125 / month", value: 24.4, display: "24+ yrs · ~$29,860 interest", tone: "bad" },
        { label: "$150 / month", value: 8, display: "8 yrs · ~$7,700", tone: "mut" },
        { label: "$200 / month", value: 4.4, display: "~4.5 yrs · ~$3,900", tone: "mut" },
        { label: "$300 / month", value: 2.5, display: "2.5 yrs · ~$2,000", tone: "good" },
      ],
    },
    sources: [
      { title: "Household Debt and Credit Report, Q3 2026 — Federal Reserve Bank of New York (press release)", url: "https://www.newyorkfed.org/newsevents/news/research/2026/20261110" },
      { title: "Quarterly Report on Household Debt and Credit, 2026:Q3 (PDF) — Federal Reserve Bank of New York", url: "https://www.newyorkfed.org/medialibrary/interactives/householdcredit/data/pdf/hhdc_2026q3.pdf" },
      { title: "Q3 2026 Credit Industry Insights Report — TransUnion", url: "https://www.transunion.com/lp/consumer-credit-insights" },
      { title: "G.19 Consumer Credit, release of November 6, 2026 (card interest rates) — Federal Reserve Board", url: "https://www.federalreserve.gov/releases/g19/20261106/g19.pdf" },
      { title: "Commercial Bank Interest Rate on Credit Card Plans, Accounts Assessed Interest — FRED", url: "https://fred.stlouisfed.org/series/TERMCBCCINTNS" },
      { title: "Regulation Z, Appendix M1: Repayment Disclosures — CFPB", url: "https://www.consumerfinance.gov/rules-policy/regulations/1026/2026-04-08/m1/" },
    ],
  },
  {
    slug: "nvidia-jensen-huang-11-days",
    youtubeId: "VK0V-YNAHgA",
    title: "Nvidia lost its CEO. 11 days later, his return added about $1 trillion.",
    company: "Nvidia",
    date: "2026-11-24",
    dek: "Jensen Huang resigned, the board said he would not return, then it reinstated him unanimously. The stock's record one-day jump shows what investors call key-person risk.",
    keyNumbers: [
      { label: "Market value added in one day", value: "$888B–$1T" },
      { label: "Previous one-day record", value: "≈ $450B" },
      { label: "NVDA drop, Oct 29 → Nov 20 close", value: "–41%" },
      { label: "Days between resignation and return", value: "11" },
    ],
    sections: [
      {
        heading: "The trillion-dollar day",
        body: [
          "On November 23, 2026, Nvidia's board announced that Jensen Huang had been reinstated as president, CEO and board member, effective immediately. The board said it voted unanimously after a series of discussions and meetings with Huang, and that it had received input from senior levels of the US government, on which basis it is confident his return poses no national security risk.",
          "The stock rose more than 30% in a single session. Depending on the timestamp, reports put the market value added at between about $888 billion and $1 trillion, roughly double the previous one-day record of about $450 billion.",
        ],
      },
      {
        heading: "Eleven days, step by step",
        body: [
          "In early November, reports said Huang had been the target of a foreign intelligence effort involving a personal relationship with a woman alleged to have ties to Chinese intelligence; China's foreign ministry called the claim groundless. On November 8, Nvidia's board opened an independent investigation.",
          "On November 11 the board accepted Huang's resignation, and on November 12 Nvidia announced it publicly. CFO Colette Kress became interim CEO and Harvey C. Jones was named the board's first-ever chair. On the November 17 earnings call, Jones said the board did not intend to reinstate Huang. Six days later, it did.",
          "Between October 29 and the November 20 close, Nvidia's stock fell about 41%. Part of that reflected a wider sell-off in AI stocks; the CEO's exit added to it.",
        ],
      },
      {
        heading: "Why one person mattered this much",
        body: [
          "Huang co-founded Nvidia in 1993 and ran it for 33 years, steering it from graphics chips for games to the hardware behind much of today's AI. In the quarter just reported, Nvidia made $115.8 billion in revenue, about 93% of it from data centers (our math).",
          "That business depends on relationships with cloud providers, AI labs and governments that control who can buy advanced chips. When those relationships run through one person, losing that person can look like losing the strategy.",
        ],
      },
      {
        heading: "Key-person risk, and the new guardrails",
        body: [
          "Key-person risk is the risk that a company's value depends so heavily on one individual that losing them changes what the business is worth. Apple pushed out Steve Jobs in 1985 and he returned in 1997; OpenAI's board fired Sam Altman in November 2023 and he was back within days.",
          "Nvidia's board paired Huang's return with new checks: the independent investigation will run to its conclusion, a National Security and Export Control Committee of independent directors has been formed, the company is searching for its first Chief Compliance Officer, and Harvey Jones remains board chair.",
        ],
      },
      {
        heading: "Three questions to ask about any company",
        body: [
          "1. If the founder disappeared tomorrow, who would the biggest customers call? 2. Is there a real succession plan, or just a name on a slide? 3. Who can say no to the CEO? A strong board isn't a threat to a great founder; it's insurance.",
          "What to watch next: the investigation's findings, lawmakers' requests for a briefing, and China. Nvidia's $130 billion guidance for next quarter already assumes no data center compute sales to China.",
        ],
      },
    ],
    takeaway: "A trillion dollars came back in one day. It can leave just as fast if the facts change. That is what key-person risk looks like on a chart.",
    chart: { title: "Biggest one-day market value gains", note: "Nvidia figure varies by timestamp ($888B–$1T); low end shown.", bars: [{ label: "Previous record", value: 450, display: "≈ $450B", tone: "mut" }, { label: "Nvidia · Nov 23, 2026", value: 888, display: "$888B+", tone: "good" }] },
    sources: [
      { title: "NVIDIA Board Reinstates Jensen Huang as President, CEO and Board Director (Form 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm" },
      { title: "NVIDIA Announces CEO Transition (Form 8-K, Nov 12, 2026)", url: "https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm" },
      { title: "Nvidia reinstates Jensen Huang as CEO amid pressure from President Trump, investors — Reuters via Yahoo Finance", url: "https://finance.yahoo.com/news/nvidia-reinstates-jensen-huang-ceo-135916841.html" },
      { title: "Nvidia reinstates Jensen Huang as CEO — CBS News", url: "https://www.cbsnews.com/news/nvidia-reinstates-jensen-huang-ceo/" },
      { title: "Nvidia Adds Record $888 Billion as Jensen Huang Returns — Benzinga", url: "https://www.benzinga.com/markets/large-cap/26/11/63536753/nvidia-stock-record-market-value-gain-jensen-huang-returns" },
      { title: "Timeline of the stunning fall and comeback of Nvidia CEO Jensen Huang — AP", url: "https://www.wdbo.com/news/business/timeline-stunning-fall-comeback-nvidia-ceo-jensen-huang/UTBYF7CT2I54ZPMLVS6O46ILWA/" },
    ],
  },
  {
    slug: "anthropic-104-billion-loss-explained",
    title: "Anthropic lost $104 billion. Here's the catch.",
    company: "Anthropic",
    date: "2026-11-23",
    dek: "Most of Anthropic's $104B nine-month net loss is a non-cash fair-value charge. Here is what the operating business actually did.",
    youtubeId: "i5OXD0OjBNE",
    keyNumbers: [
      { label: "Net loss, Jan–Sep 2026", value: "$104.0B" },
      { label: "Of which fair-value charge", value: "$94.3B" },
      { label: "Q2 2026 operating income", value: "+$974M" },
      { label: "Q3 2026 operating income", value: "–$567M" },
    ],
    sections: [
      {
        heading: "Where the $104 billion comes from",
        body: [
          "Anthropic's amended S-1 reports a $104.0 billion net loss for the first nine months of 2026. $94.3 billion of that is a change in the fair value of convertible notes and SAFEs — instruments early investors hold that later convert into shares.",
          "As the company's valuation rose, those instruments became worth more on paper. Accounting rules record that increase as a loss on the income statement. No cash leaves the company.",
        ],
      },
      {
        heading: "The operating picture",
        body: [
          "Stripping out the fair-value charge, Anthropic posted its first-ever operating profit in Q2 2026 (+$974 million), then a small operating loss in Q3 (–$567 million) as compute costs rose from 48% to 58% of revenue.",
        ],
      },
    ],
    takeaway: "The business is roughly break-even on operations while growing extremely fast. The headline loss is mostly accounting, not cash burn.",
    chart: { title: "Operating income by quarter, 2026", bars: [{ label: "Q2 2026", value: 974, display: "+$974M", tone: "good" }, { label: "Q3 2026", value: -567, display: "–$567M", tone: "bad" }] },
    sources: anthropicSources,
  },
  {
    slug: "anthropic-revenue-one-day-vs-2023",
    title: "Anthropic now makes more in one day than in all of 2023",
    company: "Anthropic",
    date: "2026-11-23",
    dek: "From $41M in 2023 to about $17B in a single quarter — and why the filing itself expects growth to slow.",
    youtubeId: "V52LXIuSn8Q",
    keyNumbers: [
      { label: "2023 revenue", value: "$41M" },
      { label: "Q3 2026 revenue", value: "$16.96B" },
      { label: "Per day in Q3 (our math)", value: "≈ $184M" },
      { label: "QoQ growth Q2→Q3", value: "+47%" },
    ],
    sections: [
      {
        heading: "The growth curve",
        body: [
          "Anthropic reported $41 million of revenue in 2023, $386 million in 2024 and $4.6 billion in 2025. In Q3 2026 alone it reported $16.96 billion — roughly $184 million per day across the quarter's 92 days (our calculation).",
        ],
      },
      {
        heading: "The part nobody is posting",
        body: [
          "Quarter-over-quarter growth slowed from about +144% (Q1 to Q2, calculated from filed figures) to +47% (Q2 to Q3). The S-1 states that growth is expected to decline over time.",
          "At an IPO valuation of roughly $1.5 trillion, the stock prices in a lot of future growth, which leaves little room for a slowdown.",
        ],
      },
    ],
    takeaway: "Extraordinary growth and a demanding valuation can both be true at once.",
    chart: { title: "Anthropic revenue", note: "2023–2025 full years; last bar is a single quarter.", bars: [{ label: "2023", value: 0.041, display: "$41M", tone: "mut" }, { label: "2024", value: 0.386, display: "$386M", tone: "mut" }, { label: "2025", value: 4.6, display: "$4.6B", tone: "mut" }, { label: "Q3 2026 alone", value: 16.96, display: "$16.96B" }] },
    sources: anthropicSources,
  },
  {
    slug: "why-ai-agents-make-anthropic-20x-more",
    youtubeId: "5ZN96NMZHRw",
    title: "Same customer, about 20× the bill: how AI agents change Anthropic's math",
    company: "Anthropic",
    date: "2026-11-23",
    dek: "Anthropic charges per token. Customers using agents like Claude Code spend about 20 times more — and cost more to serve.",
    keyNumbers: [
      { label: "Usage-based share of revenue", value: "79%" },
      { label: "Enterprise users without Claude Code", value: "< $75/mo" },
      { label: "Top 5% with Claude Code", value: "≈ 20×" },
      { label: "Compute as % of revenue, Q2 → Q3", value: "48% → 58%" },
    ],
    sections: [
      {
        heading: "Pay per token",
        body: [
          "About 79% of Anthropic's revenue in the first nine months of 2026 was consumption-based: customers pay for the tokens Claude reads and writes. The rest came from subscriptions.",
          "In Q3 2026, Claude Enterprise users who did not use Claude Code spent under $75 a month on average; the top 5% who did spent about twenty times that.",
        ],
      },
      {
        heading: "The catch",
        body: [
          "Agents run whole tasks step by step, and every step uses tokens — and compute. Compute and infrastructure rose from 48% of revenue in Q2 to 58% in Q3.",
        ],
      },
    ],
    takeaway: "Bigger revenue, bigger bill. Whether revenue outruns compute costs is the central question for AI companies.",
    chart: { title: "Compute & infrastructure as % of revenue", bars: [{ label: "Q2 2026", value: 48, display: "48%", tone: "mut" }, { label: "Q3 2026", value: 58, display: "58%", tone: "bad" }] },
    sources: anthropicSources,
  },

  {
    slug: "nvidia-115-billion-quarter",
    title: "Nvidia made $115.8 billion in three months. 93% came from one business.",
    company: "Nvidia",
    date: "2026-11-23",
    dek: "Nvidia's Q3 fiscal 2027: revenue more than doubled, data centers are almost the whole company, and next quarter's guidance assumes no China data center sales.",
    keyNumbers: [
      { label: "Q3 FY2027 revenue", value: "$115.8B" },
      { label: "Data center revenue", value: "$107.6B" },
      { label: "GAAP gross margin", value: "74.8%" },
      { label: "Q4 guidance", value: "$130B ±3%" },
    ],
    sections: [
      {
        heading: "One business is almost the whole company",
        body: [
          "For the quarter ended October 25, 2026, Nvidia reported revenue of $115.8 billion, up 103% from a year earlier. Data Center revenue was $107.6 billion, up 110% — roughly 93% of the total (our math).",
          "Edge computing — Nvidia's newer segment covering PCs, gaming, automotive and robotics — brought in $8.2 billion.",
        ],
      },
      {
        heading: "Margins and the outlook",
        body: [
          "GAAP gross margin was 74.8% and GAAP net income was $65.3 billion. For Q4 fiscal 2027, which includes an extra week, Nvidia guided revenue to $130 billion plus or minus 3%, with gross margins of 71–72%, and said it is not assuming any data center compute revenue from China.",
        ],
      },
    ],
    takeaway: "Nvidia is now, in practice, an AI data-center company with a small consumer business attached.",
    chart: { title: "Nvidia quarterly revenue", note: "Q4 FY27 is company guidance, not a result.", bars: [{ label: "Q3 FY26", value: 57.0, display: "$57.0B", tone: "mut" }, { label: "Q2 FY27", value: 96.2, display: "$96.2B", tone: "mut" }, { label: "Q3 FY27", value: 115.8, display: "$115.8B" }, { label: "Q4 FY27 (guide)", value: 130, display: "$130B" }] },
    sources: [
      { title: "NVIDIA Announces Financial Results for Third Quarter Fiscal 2027 — NVIDIA", url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Third-Quarter-Fiscal-2027/" },
      { title: "NVIDIA Q3 Fiscal 2027 revenue hits $115.8 billion — Credence Research", url: "https://www.credenceresearch.com/news/nvidia-q3-fiscal-2027-revenue-115-8-billion-vera-rubin-interim-ceo-kress" },
    ],
  },
  {
    slug: "why-kfc-restaurants-are-closing",
    title: "Why KFC restaurants are closing (it's not what you think)",
    company: "KFC / Yum! Brands",
    date: "2026-11-23",
    dek: "KFC isn't bankrupt — franchisees are. And while it closes US stores, KFC is opening thousands abroad.",
    keyNumbers: [
      { label: "Restaurants in Tasty Chick'n bankruptcy", value: "84" },
      { label: "Unpaid franchise obligations", value: "≈ $15.7M" },
      { label: "US KFCs closed in 2025", value: "161" },
      { label: "KFCs added abroad in 2025", value: "2,971" },
    ],
    sections: [
      {
        heading: "A franchisee, not KFC",
        body: [
          "Tasty Chick'n LLC, a Plano, Texas franchisee operating 75 KFC restaurants and nine KFC/Taco Bell co-branded locations across 10 states, filed for Chapter 11 on November 16, 2026. It largely stopped royalty and advertising payments to Yum! Brands in November 2025, accumulating about $15.7 million in unpaid obligations.",
          "Earlier in November, all KFC and Taco Bell restaurants in Puerto Rico closed temporarily after Yum ended its relationship with operator Encanto Restaurants, which later filed for Chapter 11.",
        ],
      },
      {
        heading: "Shrinking at home, growing abroad",
        body: [
          "KFC closed 161 US restaurants in 2025 while adding 2,971 internationally, and US sales fell about 3% while its other reported markets grew.",
        ],
      },
    ],
    takeaway: "The closures are a franchise-economics story in the US, not a collapse of the brand — KFC's growth has moved overseas.",
    chart: { title: "KFC restaurant count change, 2025", bars: [{ label: "US (closed)", value: -161, display: "–161", tone: "bad" }, { label: "International (added)", value: 2971, display: "+2,971", tone: "good" }] },
    sources: [
      { title: "See list of KFC stores closing after franchisee files for bankruptcy — ABC7", url: "https://abc7chicago.com/post/kfc-store-closures-list-franchisee-files-bankruptcy/20055466/" },
      { title: "Bankrupt Texas KFC and Taco Bell operator plans to close 10 locations — FOX 5 DC", url: "https://www.fox5dc.com/news/bankrupt-texas-kfc-taco-bell-operator-plans-close-10-locations-christmas-eve" },
      { title: "Taco Bell, KFC restaurants shutter across Puerto Rico — Nation's Restaurant News", url: "https://www.nrn.com/quick-service/taco-bell-kfc-restaurants-shutter-across-puerto-rico" },
      { title: "KFC is shrinking in America while booming overseas — Complex", url: "https://www.complex.com/life/a/bernadette-giacomazzo/kfc-shuttered-200-restaurants" },
    ],
  },
  {
    slug: "spacex-starlink-pays-the-bills",
    title: "SpaceX doesn't make its money from rockets",
    company: "SpaceX",
    date: "2026-11-23",
    dek: "Starlink brought in about 61% of SpaceX's 2025 revenue and was its only profitable segment. It is funding the rockets and the AI bet.",
    keyNumbers: [
      { label: "Starlink share of 2025 revenue", value: "61%" },
      { label: "Starlink 2025 revenue", value: "$11.4B" },
      { label: "Starlink operating margin", value: "≈ 39%" },
      { label: "Starlink subscribers, 2025", value: "8.9M" },
    ],
    sections: [
      {
        heading: "Three businesses, one that pays",
        body: [
          "SpaceX's S-1 splits the company into three segments. In 2025, Starlink (connectivity) generated about $11.4 billion — roughly 61% of revenue — at around a 39% operating margin. The launch business brought in about $4.1 billion at a loss, and the AI segment about $3.2 billion at a much larger loss.",
          "In Q1 2026 the pattern held: Starlink made $3.26 billion of revenue and $1.19 billion of operating income, while the AI segment lost $2.47 billion.",
        ],
      },
      {
        heading: "The subscriber engine",
        body: [
          "Starlink subscribers grew from 2.3 million in 2023 to 4.4 million in 2024 and 8.9 million in 2025.",
        ],
      },
    ],
    takeaway: "SpaceX is valued like a rocket company, but it is paid like a subscription internet provider.",
    chart: { title: "SpaceX 2025 revenue by segment", bars: [{ label: "Starlink", value: 11.4, display: "$11.4B", tone: "good" }, { label: "Space (launch)", value: 4.1, display: "$4.1B", tone: "mut" }, { label: "AI", value: 3.2, display: "$3.2B", tone: "mut" }] },
    sources: [
      { title: "SpaceX's Limitless Ambition: an AI conglomerate (S-1 analysis) — Tomasz Tunguz", url: "https://tomtunguz.com/spacex-s1-analysis" },
      { title: "SpaceX is going public, but without Starlink there is no story — Outlook Business", url: "https://www.outlookbusiness.com/corporate/spacex-is-going-public-but-without-starlink-there-is-no-story" },
      { title: "6 charts on SpaceX's pre-IPO financials — Morningstar", url: "https://www.morningstar.com/stocks/6-charts-spacexs-s-1-financials" },
    ],
  },
];

export const getBreakdown = (slug: string) => breakdowns.find((b) => b.slug === slug);
