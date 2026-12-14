import { describe, expect, it } from "vitest";
import {
  cadence,
  inclusions,
  noteBars,
  paymentLine,
  priceLine,
  seatsLine,
  services,
} from "./openFinanceSubscription";

describe("open finance subscription", () => {
  it("sells only what goes beyond the free tier", () => {
    expect(inclusions.map((i) => i.id)).toEqual(["library", "skills", "note", "briefing"]);
    expect(JSON.stringify({ inclusions, cadence })).not.toMatch(/explorer|back.office demo/i);
  });

  it("emphasises exactly one cadence step, the monthly one", () => {
    expect(cadence.filter((c) => c.focus).map((c) => c.when)).toEqual(["Every month"]);
  });

  it("takes the note bars from the sourced reach figures", () => {
    expect(noteBars.map((b) => b.banks)).toEqual([8, 8, 8, 1]);
    expect(noteBars.filter((b) => b.focus).map((b) => b.name)).toEqual(["Fixed scheduled"]);
  });

  it("shows no price until one is set", () => {
    expect(priceLine(null)).toBe("Price on request");
    expect(priceLine({ fromAed: 120000 })).toBe("From AED 120,000");
  });

  it("covers the whole institution by email domain, not named people", () => {
    expect(seatsLine()).toContain("work email at your institution's domain");
    expect(seatsLine()).not.toMatch(/named/i);
  });

  it("renews yearly by invoice, with the Ziina link only when it is switched on", () => {
    expect(paymentLine(false)).toContain("Renews each year by invoice");
    expect(paymentLine(false)).not.toContain("Ziina");
    expect(paymentLine(true)).toContain("Ziina");
  });

  it("does not call the payment Open Finance until Ziina confirms it", () => {
    for (const line of [paymentLine(false), paymentLine(true)]) {
      expect(line).not.toMatch(/open finance|pay by bank(?! transfer)/i);
    }
  });

  it("names no real client and keeps every service described", () => {
    const text = JSON.stringify({ inclusions, services, cadence });
    expect(text).not.toMatch(/\bNBF\b|Fujairah|adesso/i);
    for (const s of services) expect(s.what.length).toBeGreaterThan(20);
  });
});

describe("subscription page copy", () => {
  it("names no client or bid", async () => {
    const { readFileSync } = await import("node:fs");
    const copy = readFileSync("app/open-finance/subscription/page.tsx", "utf8");
    expect(copy).not.toMatch(/\bNBF\b|Fujairah|adesso/i);
  });
});
