// Shared helpers for the KaCyber Mobile Money integration.

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Prices are set here, on the server. The browser can never change them.
export const PRICES_UGX = { chat: 30000, video: 75000 } as const;
export type SessionFormat = keyof typeof PRICES_UGX;

export function kacyberBase(): string {
  return (Deno.env.get("KACYBER_BASE_URL") || "https://sandbox.kacyber.africa/api/v1").replace(/\/+$/, "");
}

export function kacyberHeaders(): Record<string, string> {
  const appId = Deno.env.get("KACYBER_APP_ID");
  const apiKey = Deno.env.get("KACYBER_API_KEY");
  if (!appId || !apiKey) throw new Error("KaCyber credentials are not configured");
  return { "X-app-id": appId, "X-API-Key": apiKey, "Content-Type": "application/json" };
}

// Accepts 0770123456, +256770123456 or 256770123456. Returns 256XXXXXXXXX or null.
export function normalizeUgPhone(input: string): string | null {
  let d = String(input || "").replace(/\D/g, "");
  if (d.startsWith("0") && d.length === 10) d = "256" + d.slice(1);
  if (!/^256\d{9}$/.test(d)) return null;
  return d;
}

// Per the KaCyber docs: MTN = 76/77/78, Airtel = 70/74/75.
export function networkFor(msisdn: string): "MTN" | "AIRTEL" | null {
  const p = msisdn.slice(3, 5);
  if (["76", "77", "78"].includes(p)) return "MTN";
  if (["70", "74", "75"].includes(p)) return "AIRTEL";
  return null;
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// HMAC-SHA256 over the exact raw body, as described in KaCyber "Callbacks & Signatures".
export async function verifySignature(rawBody: string, header: string | null, secret: string | undefined): Promise<boolean> {
  if (!secret || !header) return false;
  const hex = (header.startsWith("sha256=") ? header.slice(7) : header).toLowerCase();
  if (!/^[a-f0-9]{64}$/.test(hex)) return false;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(rawBody));
  return safeEqual(toHex(sig), hex);
}

export function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}
