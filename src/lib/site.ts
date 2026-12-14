// Public site identity and contact details for the landing page.
// WHATSAPP_NUMBER must be in international format using only digits:
// country code first, no "+", spaces or dashes (e.g. "5491123456789").
// It lives in the environment so the number never needs a code change.

export const SITE_NAME = "Los Girasoles";

export const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER ?? "";

// Instagram handle of the property (with or without the leading "@").
// It lives in the environment like the WhatsApp number so the account can
// change without a code edit; when unset the button is hidden.
export const INSTAGRAM_USERNAME = process.env.INSTAGRAM_USERNAME ?? "";

export function instagramHref(
  username: string = INSTAGRAM_USERNAME,
): string | null {
  const handle = username.trim().replace(/^@+/, "");
  return handle === "" ? null : `https://www.instagram.com/${handle}/`;
}

export const WHATSAPP_MESSAGE = [
  "Hola, estoy interesado en alquilar la propiedad.",
  "",
  "Quisiera recibir información sobre disponibilidad, precios y condiciones.",
].join("\n");

// wa.me deep link that opens WhatsApp with the message already written.
// When no number is configured it still opens WhatsApp's contact picker.
export function whatsappHref(number: string = WHATSAPP_NUMBER): string {
  const digits = number.replace(/\D/g, "");
  const text = encodeURIComponent(WHATSAPP_MESSAGE);
  return digits === ""
    ? `https://wa.me/?text=${text}`
    : `https://wa.me/${digits}?text=${text}`;
}
