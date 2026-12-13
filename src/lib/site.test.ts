import { describe, expect, it } from "vitest";

import { WHATSAPP_MESSAGE, whatsappHref } from "@/lib/site";

describe("whatsappHref", () => {
  it("builds a wa.me link keeping only digits from the number", () => {
    expect(whatsappHref("+54 9 11 2345-6789")).toBe(
      `https://wa.me/5491123456789?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    );
  });

  it("falls back to WhatsApp's contact picker without a number", () => {
    expect(whatsappHref("")).toBe(
      `https://wa.me/?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    );
  });

  it("prefills the inquiry message with the requested text", () => {
    const text = new URL(whatsappHref("5491123456789")).searchParams.get("text");
    expect(text).toBe(WHATSAPP_MESSAGE);
    expect(text).toContain("disponibilidad, precios y condiciones");
  });
});
