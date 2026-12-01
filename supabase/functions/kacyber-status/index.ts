// Lets the booking page ask "has this payment been confirmed?".
// If KaCyber's callback is late, it double-checks with KaCyber's status endpoint.
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { corsHeaders, json, kacyberBase, kacyberHeaders } from "../_shared/kacyber.ts";

const EXPIRE_AFTER_MS = 15 * 60 * 1000;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const { reference } = await req.json().catch(() => ({}));
    if (typeof reference !== "string" || !/^IS-[0-9a-f-]{36}$/.test(reference)) {
      return json({ error: "Unknown payment" }, 400);
    }

    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: p } = await supabase
      .from("kacyber_payments")
      .select("id, status, amount, currency, session_format, created_at, updated_at")
      .eq("reference", reference)
      .maybeSingle();
    if (!p) return json({ error: "Unknown payment" }, 404);

    let status = p.status as string;

    // Still waiting: check with KaCyber directly (at most every ~6 seconds).
    if (status === "pending" && Date.now() - new Date(p.updated_at).getTime() > 6000) {
      try {
        const r = await fetch(
          `${kacyberBase()}/transactions/status?reference=${encodeURIComponent(reference)}`,
          { headers: kacyberHeaders() },
        );
        if (r.ok) {
          const s = await r.json();
          const remote = String(s.status || "").toUpperCase();
          const now = new Date().toISOString();
          if (remote === "COMPLETED" && Number(s.amount) === Number(p.amount)) {
            status = "paid";
            await supabase.from("kacyber_payments").update({ status: "paid", paid_at: now, updated_at: now }).eq("id", p.id).neq("status", "paid");
          } else if (remote === "FAILED" || remote === "EXPIRED") {
            status = remote === "EXPIRED" ? "expired" : "failed";
            await supabase.from("kacyber_payments").update({ status, updated_at: now }).eq("id", p.id).eq("status", "pending");
          } else {
            await supabase.from("kacyber_payments").update({ updated_at: now }).eq("id", p.id);
            if (Date.now() - new Date(p.created_at).getTime() > EXPIRE_AFTER_MS) {
              status = "expired";
              await supabase.from("kacyber_payments").update({ status, updated_at: now }).eq("id", p.id).eq("status", "pending");
            }
          }
        }
      } catch (e) {
        console.error("[kacyber-status] reconcile failed", e instanceof Error ? e.message : e);
      }
    }

    return json({ reference, status, amount: p.amount, currency: p.currency, sessionFormat: p.session_format });
  } catch (e) {
    console.error("[kacyber-status] error", e instanceof Error ? e.message : e);
    return json({ error: "Something went wrong" }, 500);
  }
});
