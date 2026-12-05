import { describe, expect, it } from "vitest";
import { feedbackWhatsAppNumber, labAccessHref, labAccessMessage } from "./openFinancePreview";

describe("labAccessHref", () => {
  it("falls back to email while no WhatsApp number is set", () => {
    if (feedbackWhatsAppNumber !== null) return;
    const href = labAccessHref("contact@middleleap.com");
    expect(href.startsWith("mailto:contact@middleleap.com?")).toBe(true);
    expect(decodeURIComponent(href)).toContain("Access to the MiddleLeap lab");
    expect(decodeURIComponent(href)).toContain(labAccessMessage.trim());
  });
});
