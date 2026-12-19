// Server-side PesaPal lookups. The payment provider is the only source of truth
// for whether, and how much, somebody paid.
const PESAPAL_BASE_URL = "https://pay.pesapal.com/v3";

export type PesapalStatus = {
  payment_status_description: string | null;
  status_code: number | null;
  amount: number | null;
  currency: string | null;
  merchant_reference: string | null;
  payment_method: string | null;
};

export function isTrackingId(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9-]{8,64}$/.test(value);
}

export async function pesapalToken(): Promise<string> {
  const consumerKey = Deno.env.get("PESAPAL_CONSUMER_KEY");
  const consumerSecret = Deno.env.get("PESAPAL_CONSUMER_SECRET");
  if (!consumerKey || !consumerSecret) throw new Error("Payment provider not configured");
  const res = await fetch(`${PESAPAL_BASE_URL}/api/Auth/RequestToken`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ consumer_key: consumerKey, consumer_secret: consumerSecret }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.token) throw new Error("Payment provider sign-in failed");
  return data.token as string;
}

/** Reads a payment's status and returns only the fields the app needs. */
export async function pesapalStatus(orderTrackingId: string): Promise<PesapalStatus> {
  const token = await pesapalToken();
  const res = await fetch(
    `${PESAPAL_BASE_URL}/api/Transactions/GetTransactionStatus?orderTrackingId=${encodeURIComponent(orderTrackingId)}`,
    { headers: { Accept: "application/json", Authorization: `Bearer ${token}` } },
  );
  const d = await res.json().catch(() => ({}));
  return {
    payment_status_description: typeof d?.payment_status_description === "string" ? d.payment_status_description : null,
    status_code: typeof d?.status_code === "number" ? d.status_code : null,
    amount: typeof d?.amount === "number" ? d.amount : null,
    currency: typeof d?.currency === "string" ? d.currency : null,
    merchant_reference: typeof d?.merchant_reference === "string" ? d.merchant_reference : null,
    payment_method: typeof d?.payment_method === "string" ? d.payment_method : null,
  };
}

export function isCompleted(s: PesapalStatus): boolean {
  return s.payment_status_description === "Completed" || s.status_code === 1;
}
