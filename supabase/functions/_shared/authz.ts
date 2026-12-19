// Shared caller checks and output escaping for backend functions.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

export const STAFF_ROLES = ["admin", "finance_admin", "operations_admin", "content_admin"];

const jsonHeaders = (cors: Record<string, string>) => ({ ...cors, "Content-Type": "application/json" });

export type Caller = { userId: string; email: string | null; roles: string[] };

/** Verifies the caller's sign-in and that they hold one of the given roles. */
export async function requireRole(
  req: Request,
  roles: string[],
  cors: Record<string, string>,
): Promise<Caller | Response> {
  const deny = (status: number, error: string) =>
    new Response(JSON.stringify({ error }), { status, headers: jsonHeaders(cors) });
  const header = req.headers.get("authorization") || "";
  const token = header.replace(/^Bearer\s+/i, "").trim();
  if (!token) return deny(401, "Sign-in required");
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data?.user) return deny(401, "Sign-in required");
  const { data: rows } = await admin.from("user_roles").select("role").eq("user_id", data.user.id);
  const held = (rows || []).map((r: { role: string }) => r.role);
  if (!held.some((r) => roles.includes(r))) return deny(403, "You do not have permission to do this");
  return { userId: data.user.id, email: data.user.email ?? null, roles: held };
}

/** Escapes text before it is placed in an HTML email. */
export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

/** Escapes every string inside a template data object (deeply). */
export function escapeDeep<T>(value: T): T {
  if (typeof value === "string") return escapeHtml(value) as unknown as T;
  if (Array.isArray(value)) return value.map((v) => escapeDeep(v)) as unknown as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = escapeDeep(v);
    return out as T;
  }
  return value;
}

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;
export function isEmail(value: unknown): value is string {
  return typeof value === "string" && value.length <= 320 && EMAIL_RE.test(value);
}

const SITE_HOSTS = new Set(["www.innersparkafrica.com", "innersparkafrica.com"]);
/** True for our own site, Lovable preview/published hosts and local development. */
export function isTrustedOrigin(value: string | null | undefined): boolean {
  if (!value) return false;
  try {
    const u = new URL(value);
    if (u.protocol !== "https:" && u.hostname !== "localhost") return false;
    return SITE_HOSTS.has(u.hostname) || u.hostname.endsWith(".lovable.app") || u.hostname === "localhost";
  } catch {
    return false;
  }
}
