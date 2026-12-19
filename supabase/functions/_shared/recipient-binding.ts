// Confirmation emails may only go to an address that has just been submitted
// through one of the site's own forms. This stops the public email functions
// from being used to send our branded emails to people who never contacted us.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const SOURCES: Array<{ table: string; emailCol: string; timeCol: string }> = [
  { table: "contact_submissions", emailCol: "email", timeCol: "created_at" },
  { table: "career_applications", emailCol: "email", timeCol: "created_at" },
  { table: "account_deletion_requests", emailCol: "email", timeCol: "created_at" },
  { table: "training_registrations", emailCol: "email", timeCol: "created_at" },
  { table: "newsletter_subscribers", emailCol: "email", timeCol: "subscribed_at" },
  { table: "corporate_screening_bookings", emailCol: "contact_email", timeCol: "created_at" },
  { table: "assessment_emails", emailCol: "email", timeCol: "created_at" },
  { table: "ad_sales_leads", emailCol: "email", timeCol: "created_at" },
  { table: "chat_leads", emailCol: "email", timeCol: "created_at" },
];

export async function recentlySubmitted(email: string, minutes = 30): Promise<boolean> {
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const since = new Date(Date.now() - minutes * 60 * 1000).toISOString();
  const pattern = email.trim().replace(/[\\%_]/g, (c) => `\\${c}`);
  const checks = await Promise.all(
    SOURCES.map(async (s) => {
      const { data, error } = await admin
        .from(s.table)
        .select(s.emailCol)
        .ilike(s.emailCol, pattern)
        .gte(s.timeCol, since)
        .limit(1);
      return !error && !!data && data.length > 0;
    }),
  );
  return checks.some(Boolean);
}

/** True when the caller is signed in as staff, an active therapist or a corporate HR admin. */
export async function signedInTeamMember(req: Request): Promise<{ userId: string } | null> {
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return null;
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data?.user) return null;
  const uid = data.user.id;
  const [roles, therapist, hr] = await Promise.all([
    admin.from("user_roles").select("role").eq("user_id", uid).in("role", ["admin", "finance_admin", "operations_admin", "content_admin"]).limit(1),
    admin.from("therapist_accounts").select("id").eq("user_id", uid).eq("is_active", true).limit(1),
    admin.from("corporate_hr_admins").select("id").eq("user_id", uid).eq("is_active", true).limit(1),
  ]);
  const ok = (roles.data?.length || 0) > 0 || (therapist.data?.length || 0) > 0 || (hr.data?.length || 0) > 0;
  return ok ? { userId: uid } : null;
}
