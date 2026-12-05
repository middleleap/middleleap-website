// Content for /open-finance/preview, the unlisted feedback page.
//
// Everything here is public: Nebras community hub metrics, banks' own
// announcements, and fictional banks (Meridian, Liwa, Example Bank).
// Nothing from client work belongs in this file.

export const previewDataAsOf = "29 Nov 2026";
export const previewReadOn = "2 Dec 2026";

/** Banks with each capability in use (10 or more successful calls or payments), out of nine. */
export const capabilityReach = [
  { name: "Single instant payments", banks: 8, focus: true },
  { name: "Variable on-demand payments", banks: 8 },
  { name: "Balances and transactions", banks: 8 },
  { name: "Standing orders and direct debits", banks: 5 },
  { name: "Products held, with rates", banks: 3 },
  { name: "Fixed and scheduled payments", banks: 1 },
  { name: "Cards, loans and mortgages data", banks: 0 },
  { name: "Account opening", banks: 0 },
  { name: "Business accounts (SME)", banks: 0 },
] as const;

export const headlineFigures = [
  { value: "8 of 9", label: "major banks live with balances, transactions, instant and variable payments" },
  { value: "~32,000", label: "accepted payments of all types in Nov 2026, up from under 600 a month a year earlier" },
  { value: "6 of 15", label: "API families with no traffic at any of the nine banks" },
] as const;

export type Readiness = "live" | "check" | "not-live";

export const useCases: ReadonlyArray<{
  rank: string;
  title: string;
  summary: string;
  value: string;
  role: string;
  needs: string;
  readiness: Readiness;
  readinessLabel: string;
  wide?: boolean;
}> = [
  {
    rank: "1",
    title: "Fund a new account from another bank",
    summary: "The customer moves money in during their first session.",
    value: "Deposits on day one; an unfunded account is the costliest kind.",
    role: "TPP, service initiation",
    needs: "TPP licence or bank-as-TPP route; payee name check where available",
    readiness: "live",
    readinessLabel: "Live · 8 of 9 banks",
  },
  {
    rank: "2",
    title: "Sweeps and automatic top-ups",
    summary: "Money moves between banks under rules the customer sets once.",
    value: "Recurring inflows without a fixed schedule.",
    role: "TPP, service initiation",
    needs: "Variable on-demand payment consent",
    readiness: "live",
    readinessLabel: "Live · 8 of 9 banks",
  },
  {
    rank: "3",
    title: "See all your money in one place",
    summary: "Balances and transactions from the customer's other banks, in your app.",
    value: "Becomes the customer's main view and informs every later offer.",
    role: "TPP, data sharing",
    needs: "Licence route and a stated data purpose",
    readiness: "live",
    readinessLabel: "Live · 8 of 9 banks",
  },
  {
    rank: "4",
    title: "Onboarding with verified income",
    summary: "Salary data from the customer's other bank pre-fills the application.",
    value: "Faster decisions with fewer documents. Adds to your own checks; doesn't replace them.",
    role: "TPP, data sharing",
    needs: "Consent covering the onboarding purpose",
    readiness: "check",
    readinessLabel: "Data quality varies",
  },
  {
    rank: "5",
    title: "Refinance offers",
    summary: "Loan and card data reveals a better rate the customer qualifies for.",
    value: "High, once loan and card data flows.",
    role: "TPP, data sharing",
    needs: "Consent that names offers as the purpose",
    readiness: "not-live",
    readinessLabel: "Not live yet",
  },
  {
    rank: "6",
    title: "Renewal quotes from existing policies",
    summary: "Policy data from the customer's current insurer pre-fills a renewal or switching quote.",
    value: "Shorter quote journeys and better-priced renewals, once insurers are live.",
    role: "TPP, insurance data sharing",
    needs: "Insurance data consent; insurers live on the platform",
    readiness: "not-live",
    readinessLabel: "No insurers live · 3 testing",
  },
  {
    rank: "Before 1",
    title: "Be ready as a data provider",
    summary: "Your own APIs certified and declared in the directory.",
    value: "Expected of a bank before it uses other banks' data.",
    role: "LFI, data provider",
    needs: "API certification and directory declaration",
    readiness: "check",
    readinessLabel: "Prerequisite",
    wide: true,
  },
];

export const teardown: ReadonlyArray<{
  bank: string;
  launch: string;
  sources: ReadonlyArray<{ label: string; href: string }>;
  reliesOn: string;
  stillOpen: string;
}> = [
  {
    bank: "ADIB",
    launch: "First UAE bank licensed as a TPP, Apr 2026",
    sources: [
      { label: "ADIB", href: "https://www.adib.ae/en/news/2026/apr/uaes-open-finance-altareq-initiative" },
      { label: "WAM", href: "https://www.wam.ae/en/article/bzqun1z-adib-becomes-uae’s-first-bank-licensed-operate" },
    ],
    reliesOn: "A TPP licence; other banks' data APIs",
    stillOpen: "Which journeys use it, and how many customers connect",
  },
  {
    bank: "FAB",
    launch: "Clearer spending: merchant names, categories and forecasts, built with Moneythor and Mastercard",
    sources: [{ label: "source", href: "https://thedigitalbanker.com/fab-customers-gain-deeper-spending-visibility-through-moneythor-mastercard-partnership/" }],
    reliesOn: "FAB's own transaction data and partner enrichment",
    stillOpen: "Whether it extends to accounts at other banks",
  },
  {
    bank: "Emirates NBD",
    launch: "AI market insights for wealth customers on ENBD X, with Bridgewise",
    sources: [{ label: "source", href: "https://www.emiratesnbd.com/en/media-center/emirates-nbd-and-bridgewise-launch-ai-powered" }],
    reliesOn: "A third-party research engine",
    stillOpen: "No link to the customer's holdings elsewhere",
  },
  {
    bank: "Mashreq",
    launch: "Money Insights, personal finance in the app, May 2026",
    sources: [{ label: "source", href: "https://www.mashreq.com/en/uae/news/2026/may/mashreq-launches-money-insights/" }],
    reliesOn: "Mashreq's own account data",
    stillOpen: "Whether Open Finance data feeds it",
  },
  {
    bank: "RAKBANK",
    launch: "rai, a generative AI assistant in the app",
    sources: [{ label: "source", href: "https://www.qorusglobal.com/innovations/31554-rakbank-introduces-rai-a-firstofitskind-genaipowered-digital-assistant-in-the-banking-sector" }],
    reliesOn: "RAKBANK's own data and services",
    stillOpen: "Whether it can act, not just answer",
  },
  {
    bank: "Wio",
    launch: "Wio Family, shared banking for households",
    sources: [{ label: "source", href: "https://mena.entrepreneur.com/news-and-trends/wio-bank-launches-wio-family-the-uaes-first-shared/500048" }],
    reliesOn: "Accounts held at Wio",
    stillOpen: "Family money held at other banks",
  },
];

/**
 * Feedback goes to Michael on WhatsApp. Until the number is set this stays
 * null and the button falls back to an email with the same three questions.
 * Digits only, with the country code (for example "9715XXXXXXXX").
 */
export const feedbackWhatsAppNumber: string | null = null;

export const feedbackMessage = [
  "Feedback on the MiddleLeap Open Finance preview:",
  "",
  "1. Would you forward this, and to whom?",
  "",
  "2. What's missing?",
  "",
  "3. What's wrong or unconvincing?",
  "",
].join("\n");

export function feedbackHref(contactEmail: string): string {
  if (feedbackWhatsAppNumber) {
    return `https://wa.me/${feedbackWhatsAppNumber}?text=${encodeURIComponent(feedbackMessage)}`;
  }
  return `mailto:${contactEmail}?subject=${encodeURIComponent("Open Finance preview feedback")}&body=${encodeURIComponent(feedbackMessage)}`;
}

/**
 * The lab (lab.middleleap.com) holds the full explorer and the use case
 * prototypes behind an email sign-in. Asking for access uses the same
 * channel as feedback: WhatsApp once the number is set, email until then.
 */
export const labAccessMessage =
  "Please give me access to the MiddleLeap lab. The email address I'll sign in with is: ";

export function labAccessHref(contactEmail: string): string {
  if (feedbackWhatsAppNumber) {
    return `https://wa.me/${feedbackWhatsAppNumber}?text=${encodeURIComponent(labAccessMessage)}`;
  }
  return `mailto:${contactEmail}?subject=${encodeURIComponent("Access to the MiddleLeap lab")}&body=${encodeURIComponent(labAccessMessage)}`;
}
