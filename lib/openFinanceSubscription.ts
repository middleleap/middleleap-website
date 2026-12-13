// The Open Finance subscription offer (/open-finance/subscription).
//
// Unlisted while the offer is a draft: prices are not set and the lab is not
// yet open to subscribers. Everything a buyer reads on the page comes from
// here so the wording can be reviewed in one place.

import { capabilityReach, previewDataAsOf } from "./openFinancePreview";

/**
 * The annual price per institution. `null` until Michael sets it: the page then
 * says the price is on request rather than showing a placeholder.
 */
export const subscriptionPrice: { fromAed: number } | null = null;

/**
 * The yearly renewal invoice can carry a Ziina payment link beside bank
 * transfer. Off until MiddleLeap's Ziina business account is set up and
 * checked; the page then offers bank transfer only. The wording does not call
 * it an Open Finance payment: Ziina has not confirmed that a business payment
 * link can be settled by bank.
 */
export const ziinaLinkEnabled = false;

export type Inclusion = {
  id: "library" | "skills" | "note" | "explorer" | "backoffice" | "briefing";
  label: string;
  title: string;
  body: string;
};

export const inclusions: readonly Inclusion[] = [
  {
    id: "library",
    label: "Library",
    title: "Prototypes and decks",
    body: "Use cases as clickable journeys, with the Al Tareq screens and a slide deck each, on fictional banks. New ones are added through the year.",
  },
  {
    id: "skills",
    label: "Skills",
    title: "The skills pack for Claude",
    body: "Open Finance, prototyping, risk review, new product approval and Islamic banking skills, updated as the Standards change.",
  },
  {
    id: "note",
    label: "Monthly note",
    title: "What changed, and what to do",
    body: "Changes in the Standards and errata, what they mean for your screens and APIs, and where the banks stand.",
  },
  {
    id: "explorer",
    label: "Explorer",
    title: "Where each journey stands",
    body: "Journeys placed by value and by how many major banks have live traffic for them, kept current.",
  },
  {
    id: "backoffice",
    label: "Back office",
    title: "The back-office demo",
    body: "Consent operations, disputes and reconciliation on synthetic data.",
  },
  {
    id: "briefing",
    label: "Briefing",
    title: "A quarterly briefing",
    body: "An hour with Michael for your team and sponsors: what changed, and what to do next.",
  },
];

export const cadence = [
  { when: "Always", what: "Library, explorer and back-office demo", focus: false },
  { when: "Every month", what: "A note, and skill updates as the Standards move", focus: true },
  { when: "Every quarter", what: "A briefing with Michael", focus: false },
  { when: "On request", what: "Services on subscriber terms", focus: false },
] as const;

export const services = [
  {
    name: "On-brand prototype",
    what: "Your chosen use case in your brand and app style, with the API calls, consent wording and business rules drafted for your compliance team.",
    length: "Typically about two weeks",
  },
  {
    name: "Back-office pilot",
    what: "The Open Finance back office set up for your products, on your test data.",
    length: "A pilot",
  },
  {
    name: "Delivery with Loom Shuttle",
    what: "Governed delivery from an approved prototype.",
    length: "An engagement",
  },
] as const;

export const audiences = ["Banks", "Third-party providers", "Insurers"] as const;

/** The note tile shows the sourced reach for the four main journey types. */
export const noteBars = [
  { name: "Single instant", source: "Single instant payments" },
  { name: "Data sharing", source: "Balances and transactions" },
  { name: "Variable on-demand", source: "Variable on-demand payments" },
  { name: "Fixed scheduled", source: "Fixed and scheduled payments" },
].map(({ name, source }) => {
  const row = capabilityReach.find((r) => r.name === source);
  if (!row) throw new Error(`No capability named ${source}`);
  return { name, banks: row.banks, focus: row.banks <= 1 };
});

export const noteDataAsOf = previewDataAsOf;

export function priceLine(price = subscriptionPrice): string {
  if (!price) return "Price on request";
  return `From AED ${price.fromAed.toLocaleString("en-GB")}`;
}

/**
 * Access is per institution: the lab admits everyone signing in with a work
 * email at the institution's domain, so there is no list of named people.
 */
export function seatsLine(): string {
  return "Covers your whole team: anyone with a work email at your institution's domain.";
}

export function paymentLine(ziina = ziinaLinkEnabled): string {
  return ziina
    ? "Renews each year by invoice. Pay by bank transfer, or by card through the Ziina link on the invoice."
    : "Renews each year by invoice, paid by bank transfer.";
}
