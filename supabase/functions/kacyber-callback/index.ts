// Receives KaCyber's signed payment result and marks the payment paid or failed.
// Security: the signature is checked against the exact raw body BEFORE anything is trusted.
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { verifySignature } from "../_shared/kacyber.ts";

serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const rawBody = await req.text();
  const signature = req.headers.get("X-KaCyber-Signature");
  const valid = await verifySignature(rawBody, signature, Deno.env.get("KACYBER_CALLBACK_SECRET"));
  if (!valid) {
    console.warn("[kacyber-callback] rejected: bad or missing signature");
    return new Response("Invalid signature", { status: 401 });
  }

  let event: any;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }

  const reference = String(event.externalReference || event.externalReferenceID || "");
  const outcome = String(event.status || "").toUpperCase();
  if (!reference || !outcome) return new Response(null, { status: 204 });

  const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  const { data: payment, error } = await supabase
    .from("kacyber_payments")
    .select("id, status, amount, currency, kacyber_reference")
    .eq("reference", reference)
    .maybeSingle();

  if (error) {
    // Could not read our records: ask KaCyber to retry.
    console.error("[kacyber-callback] db read failed", error.message);
    return new Response("Temporary error", { status: 500 });
  }
  if (!payment) {
    console.warn("[kacyber-callback] unknown reference", reference);
    return new Response(null, { status: 204 });
  }

  // A payment that is already settled is never changed by a late or repeated message.
  if (payment.status === "paid") return new Response(null, { status: 204 });

  const now = new Date().toISOString();

  if (outcome === "COMPLETED") {
    const amountOk = Number(event.amount) === Number(payment.amount);
    const currencyOk = String(event.Currency || event.currency || "UGX").toUpperCase() === payment.currency;
    if (!amountOk || !currencyOk) {
      console.error("[kacyber-callback] amount/currency mismatch", reference, event.amount, event.Currency);
      await supabase
        .from("kacyber_payments")
        .update({ status: "review", failure_note: "Amount or currency did not match", updated_at: now })
        .eq("id", payment.id);
      return new Response(null, { status: 204 });
    }
    const { error: upErr } = await supabase
      .from("kacyber_payments")
      .update({
        status: "paid",
        paid_at: now,
        updated_at: now,
        kacyber_reference: event.kacyberReference ?? payment.kacyber_reference,
      })
      .eq("id", payment.id);
    if (upErr) {
      console.error("[kacyber-callback] db update failed", upErr.message);
      return new Response("Temporary error", { status: 500 });
    }
  } else if (outcome === "FAILED" || outcome === "EXPIRED") {
    const { error: upErr } = await supabase
      .from("kacyber_payments")
      .update({
        status: outcome === "EXPIRED" ? "expired" : "failed",
        failure_note: "Not approved or declined",
        updated_at: now,
      })
      .eq("id", payment.id);
    if (upErr) {
      console.error("[kacyber-callback] db update failed", upErr.message);
      return new Response("Temporary error", { status: 500 });
    }
  }

  return new Response(null, { status: 204 });
});
