export type HeroVariantId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface HeroVariant {
  id: HeroVariantId;
  question: string;
  line: string;
}

export interface HeroMarket {
  price: string;
  nationality: string;
  /** Stable H1, e.g. "Online therapy in Uganda from UGX 30,000" */
  h1: string;
  /** Shown only with the late-night variant */
  helpline?: string;
}

export const HERO_MARKETS = {
  uganda: {
    price: "UGX 30,000",
    nationality: "Ugandan",
    h1: "Online therapy in Uganda from UGX 30,000",
    helpline: "In danger now? Call 0800-21-21-21",
  },
  nigeria: {
    price: "₦4,000",
    nationality: "Nigerian",
    h1: "Online therapy in Nigeria from ₦4,000",
  },
  // TODO(kenya): confirm the Kenya chat price before using this config.
  kenya: {
    price: "TODO_KENYA_PRICE",
    nationality: "Kenyan",
    h1: "Online therapy in Kenya",
  },
} satisfies Record<string, HeroMarket>;

export const HERO_VARIANTS: Record<HeroVariantId, HeroVariant> = {
  1: { id: 1, question: "Hey. How are you, really?", line: "If \"I'm fine\" hasn't been true for a while, talk to a licensed {nationality} therapist. Sessions from {price}. It helps to talk, and there's no judgment here." },
  2: { id: 2, question: "Good morning. How are you starting today, really?", line: "Before the day takes over, give yourself a few minutes. Talk to a licensed {nationality} therapist from {price}." },
  3: { id: 3, question: "Busy day. Has anyone asked how you are?", line: "Use your break to talk to someone who listens. Chat or video sessions from {price}." },
  4: { id: 4, question: "Still carrying this morning with you?", line: "You don't have to carry it until evening. Licensed {nationality} therapists, sessions from {price}." },
  5: { id: 5, question: "Long day. Who checks on you?", line: "Tonight can feel different. Talk to a licensed {nationality} therapist after work, from {price}." },
  6: { id: 6, question: "Still awake?", line: "You don't have to work it out alone tonight. Send a free anonymous Whisper, or book a session from {price}." },
  7: { id: 7, question: "New week. How are you really feeling about it?", line: "Start it with support. Sessions from {price}, paid by Mobile Money." },
  8: { id: 8, question: "Made it to Friday. How are you, honestly?", line: "Give yourself a real check-in before the weekend. Sessions from {price}." },
  9: { id: 9, question: "It's the weekend. When did you last properly rest?", line: "A calm space to talk, from your own phone. Sessions from {price}." },
  10: { id: 10, question: "Sunday evening. Is the week ahead sitting heavy?", line: "You don't have to face Monday alone. Talk to a licensed {nationality} therapist from {price}." },
};

/** Precedence: late night, Sunday 16–22, Monday, Friday, Saturday, time slots, default. */
export function pickHeroVariant(d: Date): HeroVariantId {
  const h = d.getHours();
  const day = d.getDay(); // 0 Sun
  if (h >= 22 || h < 5) return 6;
  if (day === 0 && h >= 16) return 10;
  if (day === 1) return 7;
  if (day === 5) return 8;
  if (day === 6) return 9;
  if (h < 12) return 2;
  if (h < 15) return 3;
  if (h < 18) return 4;
  if (h < 22) return 5;
  return 1;
}

export function fillTokens(text: string, m: HeroMarket): string {
  return text.replace(/\{price\}/g, m.price).replace(/\{nationality\}/g, m.nationality);
}
