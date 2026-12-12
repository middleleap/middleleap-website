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
  it("lists six inclusions with unique ids", () => {
    expect(inclusions).toHaveLength(6);
    expect(new Set(inclusions.map((i) => i.id)).size).toBe(6);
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
    expect(priceLine({ fromAed: 120000, namedPeople: 10 })).toBe("From AED 120,000");
    expect(seatsLine({ fromAed: 120000, namedPeople: 10 })).toContain("up to 10 named people");
  });

  it("offers pay by bank only when it is switched on", () => {
    expect(paymentLine(false)).not.toContain("Ziina");
    expect(paymentLine(true)).toContain("Ziina");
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
