// Starts a KaCyber Mobile Money collection (UGX, MTN or Airtel).
// The price is decided here, never by the browser.
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  corsHeaders,
  json,
  kacyberBase,
  kacyberHeaders,
  networkFor,
  normalizeUgPhone,
  PRICES_UGX,
  type SessionFormat,
} from "../_shared/kacyber.ts";

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const body = await req.json().catch(() => null);
    if (!body) return json({ error: "Invalid request" }, 400);

    const format = body.sessionFormat as SessionFormat;
    if (format !== "chat" && format !== "video") return json({ error: "Choose chat or video" }, 400);

    const name = String(body.name || "").trim();
    if (name.length < 2 || name.length > 100) return json({ error: "Please enter your full name" }, 400);

    const msisdn = normalizeUgPhone(body.phone);
    if (!msisdn) return json({ error: "Enter a Uganda mobile number, for example 0772 123 456" }, 400);
    const network = networkFor(msisdn);
    if (!network) return json({ error: "Only MTN and Airtel numbers can pay by Mobile Money" }, 400);

    const email = body.email ? String(body.email).trim().slice(0, 200) : null;
    const amount = PRICES_UGX[format];

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    // Abuse guard: no more than 3 unfinished payment requests per number in 10 minutes.
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await supabase
      .from("kacyber_payments")
      .select("id", { count: "exact", head: true })
      .eq("msisdn", msisdn)
      .eq("status", "pending")
      .gte("created_at", since);
    if ((count ?? 0) >= 3) {
      return json({ error: "A payment is already waiting for approval on this number. Check your phone." }, 429);
    }

    const reference = `IS-${crypto.randomUUID()}`;

    const { error: insertError } = await supabase.from("kacyber_payments").insert({
      reference,
      session_format: format,
      amount,
      currency: "UGX",
      customer_name: name,
      customer_email: email,
      msisdn,
      network,
      booking_details: body.bookingDetails && typeof body.bookingDetails === "object" ? body.bookingDetails : {},
    });
    if (insertError) {
      console.error("[kacyber-collect] insert failed", insertError.message);
      return json({ error: "Could not start the payment. Please try again." }, 500);
    }

    const res = await fetch(`${kacyberBase()}/momo/collections`, {
      method: "POST",
      headers: kacyberHeaders(),
      body: JSON.stringify({
        externalReferenceID: reference,
        customerName: name,
        narration: `InnerSpark Africa ${format} therapy session`,
        Currency: "UGX",
        amount,
        msisdn,
        network,
      }),
    });
    const result = await res.json().catch(() => ({}));

    if (res.status !== 202 && res.status !== 200) {
      console.error("[kacyber-collect] KaCyber rejected", res.status, result?.errorCode, result?.message);
      await supabase
        .from("kacyber_payments")
        .update({ status: "failed", failure_note: `KaCyber ${res.status} ${result?.errorCode || ""}`.trim(), updated_at: new Date().toISOString() })
        .eq("reference", reference);
      return json({ error: "The payment provider could not start this payment. Please try again or use another number." }, 502);
    }

    await supabase
      .from("kacyber_payments")
      .update({ kacyber_reference: result?.kacyberReference ?? null, updated_at: new Date().toISOString() })
      .eq("reference", reference);

    return json({ reference, status: "pending", amount, currency: "UGX", network });
  } catch (e) {
    console.error("[kacyber-collect] error", e instanceof Error ? e.message : e);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
});
