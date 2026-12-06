import { MARKET_LANDINGS, type MarketLanding } from "@/data/marketLandings";
import type { HeroMarket } from "@/lib/heroVariants";

/** Route aliases keep duplicate keyword pages on the same underlying price list. */
export const MARKET_ROUTE_ALIASES: Record<string, string> = {
  "therapy-in-uganda": "uganda",
  "online-therapy-nigeria": "nigeria",
  "online-therapy-ghana": "ghana",
  "online-therapy-tanzania": "tanzania",
  "online-therapy-south-africa": "south-africa",
  "online-therapy-africa": "usa",
  "online-therapy-diaspora": "usa",
  "therapy-for-executives": "usa",
  "therapy-for-students-africa": "usa",
};

export function bookingMarketKey(market: MarketLanding): string {
  return MARKET_ROUTE_ALIASES[market.slug] || market.slug;
}

export function resolveMarketKey(pathname: string, search = ""): string {
  const parts = pathname.split("/").filter(Boolean);
  const pathPart = (parts[0] === "check" ? parts[1] : parts[0])?.toLowerCase() || "";
  const queryPart = new URLSearchParams(search).get("market")?.toLowerCase() || "";
  const candidate = MARKET_ROUTE_ALIASES[queryPart] || queryPart || MARKET_ROUTE_ALIASES[pathPart] || pathPart;
  return MARKET_LANDINGS[candidate] ? candidate : "";
}

/** Match the booking form's existing local-estimate rounding exactly. */
export function formatMarketMoney(market: MarketLanding, ugx: number): string {
  const raw = ugx * market.videoAmount / 75000;
  const step = raw >= 10000 ? 500 : raw >= 1000 ? 100 : 1;
  const amount = Math.round(raw / step) * step;
  return market.currency === "USD" ? `$${amount.toLocaleString()}` : `${market.currency} ${amount.toLocaleString()}`;
}

export function marketGroupPrice(market: MarketLanding): string {
  return `from ${formatMarketMoney(market, 25000)}`;
}

export function marketCheckoutNote(market: MarketLanding): string {
  if (["UGX", "KES", "TZS", "USD"].includes(market.currency)) {
    return `Voice sessions are also available. Pay by ${market.paymentLabel}.`;
  }
  return `Voice sessions are also available. Prices are local estimates; online card checkout processes USD and your provider confirms the final conversion.`;
}

const NATIONALITIES: Record<string, string> = {
  UG: "Ugandan", KE: "Kenyan", NG: "Nigerian", GH: "Ghanaian", ZA: "South African",
  TZ: "Tanzanian", RW: "Rwandan", BW: "Botswana", NA: "Namibian", GM: "Gambian",
  US: "American", CA: "Canadian", GB: "British", IE: "Irish", DE: "German",
  FR: "French", NL: "Dutch", CH: "Swiss", BE: "Belgian", ES: "Spanish",
  PT: "Portuguese", IT: "Italian", NO: "Norwegian", SE: "Swedish", DK: "Danish",
  FI: "Finnish", AU: "Australian", NZ: "New Zealand",
};

export function marketHero(market: MarketLanding): HeroMarket {
  const global = ["online-therapy-africa", "online-therapy-diaspora", "therapy-for-executives", "therapy-for-students-africa"].includes(market.slug);
  return {
    price: market.chatPrice,
    nationality: global ? "African" : NATIONALITIES[market.code] || "African",
    h1: market.h1,
    helpline: market.code === "UG" ? "In danger now? Call 0800-21-21-21" : undefined,
  };
}

export function marketWellbeingPath(market?: MarketLanding): string {
  return market?.slug === "kenya" ? "/check/kenya" : "/wellbeing-check";
}
