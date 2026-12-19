import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { isTrustedOrigin } from "../_shared/authz.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CREATE-PAYMENT] ${step}${detailsStr}`);
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");
    logStep("Stripe key verified");

    const { customerEmail, customerName, bookingDetails, returnPath } = await req.json();
    
    if (!customerEmail && !customerName) {
      throw new Error("Customer email or name is required");
    }

    logStep("Request parsed", { hasEmail: !!customerEmail, returnPath: typeof returnPath === "string" ? returnPath.slice(0, 80) : null });

    // After paying, people are only ever sent back to our own site.
    const requestOrigin = req.headers.get("origin");
    const baseUrl = isTrustedOrigin(requestOrigin) ? requestOrigin! : "https://www.innersparkafrica.com";
    const safePath = (fallback: string) =>
      typeof returnPath === "string" && /^\/[A-Za-z0-9\-_/]*$/.test(returnPath) && !returnPath.startsWith("//") ? returnPath : fallback;

    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });

    // We never attach a checkout to an existing customer record chosen by email alone.
    const customerId: string | undefined = undefined;

    // Build metadata from booking details
    const metadata: Record<string, string> = {};
    if (bookingDetails) {
      if (bookingDetails.name) metadata.customer_name = bookingDetails.name;
      if (bookingDetails.phone) metadata.phone = bookingDetails.phone;
      if (bookingDetails.preferredDay) metadata.preferred_day = bookingDetails.preferredDay;
      if (bookingDetails.preferredTime) metadata.preferred_time = bookingDetails.preferredTime;
      if (bookingDetails.preferredLanguage) metadata.preferred_language = bookingDetails.preferredLanguage;
      if (bookingDetails.country) metadata.country = bookingDetails.country;
      if (bookingDetails.specialistName) metadata.specialist = bookingDetails.specialistName;
      if (bookingDetails.assessmentType) metadata.assessment_type = bookingDetails.assessmentType;
      if (bookingDetails.severity) metadata.severity = bookingDetails.severity;
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      customer_email: customerId ? undefined : customerEmail,
      line_items: [
        {
          price: "price_1T0dekD2HjwgbgoMoAHFxd5H",
          quantity: 1,
        },
      ],
      mode: "payment",
      metadata,
      success_url: `${baseUrl}${safePath('/payment-success')}?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}${safePath('/payment-canceled')}?payment=canceled`,
    });

    logStep("Checkout session created", { sessionId: session.id });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
