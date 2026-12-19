import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { pesapalStatus, isTrackingId } from "../_shared/pesapal.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const PESAPAL_BASE_URL = "https://pay.pesapal.com/v3";

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { orderTrackingId } = await req.json();
    if (!isTrackingId(orderTrackingId)) {
      throw new Error("orderTrackingId is required");
    }
    // Return only the outcome, never the provider's full record (payer details stay private).
    const full = await pesapalStatus(orderTrackingId);
    const statusData = { payment_status_description: full.payment_status_description, status_code: full.status_code };

    return new Response(JSON.stringify(statusData), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error('check-pesapal-status error', error instanceof Error ? error.message : 'unknown');
    return new Response(JSON.stringify({ error: 'Could not check the payment' }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
