import { site } from "@/content/site";

const MAX_MESSAGE = 1500;
// Unambiguous characters only (no 0/O, 1/I/L), so a reference is easy to read out on a call.
const REF_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

/** Remove control characters (keeping new lines) and cap the length. */
export function cleanText(input: string, max = MAX_MESSAGE): string {
  return input.replace(/[\u0000-\u0009\u000B-\u001F\u007F​-‏‪-‮⁦-⁩]/g, "").slice(0, max);
}

/** wa.me link with a pre-filled message. Nothing is sent until the visitor taps send in WhatsApp. */
export function waLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(cleanText(message))}` : base;
}

/** Booking reference like VTR-1412-K7QM, made with the browser's secure random generator. */
export function makeRef(now = new Date()): string {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const code = Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join("");
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  return `VTR-${dd}${mm}-${code}`;
}

export function tripMessage(name: string, length: string): string {
  return `Hi ${site.name}, I'd like a quote for the ${name} (${length}).\nDates: \nPeople: `;
}

export const helloMessage = `Hi ${site.name}, I'd like help planning a trip to Valmiki Tiger Reserve.`;

export const safariMessage = `Hi ${site.name}, please book a jungle safari for us. Our date, number of people, and morning or evening:`;

export function roomMessage(roomType: string): string {
  return `Hi ${site.name}, I'd like to book: ${roomType}.\nDates: \nPeople: \nRooms: `;
}
