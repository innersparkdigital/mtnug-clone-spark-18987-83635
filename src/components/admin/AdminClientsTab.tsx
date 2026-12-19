import { csvSafeCell } from "@/lib/csv";
import { Fragment, useEffect, useMemo, useState } from "react";
import ClientSetupInviteButton from "@/components/ClientSetupInviteButton";
import { supabase } from "@/integrations/supabase/client";
import { SESSION_TYPES, normalizeSessionType } from "@/lib/sessionTypes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Loader2, AlertOctagon, Download, Eye, Receipt, Save, MessageCircle, Plus, Trash2, Mail, FileSpreadsheet, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Calendar, Star, Link2, CheckCircle2, Clock3, Pencil } from "lucide-react";
import { toast } from "sonner";
import AdminClientDetailDialog from "./AdminClientDetailDialog";
import AddClientDialog from "./AddClientDialog";
import { buildReceiptPdf, makeReceiptNumber } from "@/lib/receiptPdf";
import { downloadConsentPdf } from "@/lib/consentPdf";
import * as XLSX from "xlsx";
import { copyToClipboard } from "@/lib/copyToClipboard";

interface Row {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  presenting_concern: string | null;
  created_at: string;
  last_seen_at: string | null;
  therapist_id: string;
  therapist_name: string;
  active_tools: number;
  completed_tools: number;
  total_tools: number;
  open_alerts: number;
  last_submission_at: string | null;
  next_session_date: string | null;
  client_code: string | null;
  country: string | null;
  session_type: string | null;
  duration_mins: number | null;
  session_rating: number | null;
  would_rebook: boolean | null;
  amount_ugx: number | null;
  therapist_share_ugx: number | null;
  innerspark_share_ugx: number | null;
  paid_status: string | null;
  receipt_number: string | null;
  receipt_url: string | null;
  last_session_date: string | null;
  therapist_paid: boolean | null;
  therapist_paid_at: string | null;
  receipt_sent_at: string | null;
  client_type: string | null;
  consent_signed: boolean;
  consent_signed_at: string | null;
}

const fmtUGX = (n: number | null) => (n ? `UGX ${Math.round(Number(n)).toLocaleString()}` : "—");

/** Normalize DB date / ISO / dd-mm-yyyy into YYYY-MM-DD for <input type="date">. */
const toDateInput = (raw: string | null | undefined): string => {
  if (!raw) return "";
  const s = String(raw).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  // dd/mm/yyyy or dd-mm-yyyy
  const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmy) {
    const dd = dmy[1].padStart(2, "0");
    const mm = dmy[2].padStart(2, "0");
    return `${dmy[3]}-${mm}-${dd}`;
  }
  const t = Date.parse(s);
  if (!Number.isNaN(t)) {
    const d = new Date(t);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }
  return "";
};

/** Display as dd/mm/yyyy for East Africa staff. */
const fmtDMY = (raw: string | null | undefined): string => {
  const iso = toDateInput(raw);
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

const RatingStars = ({ value }: { value: number | null }) => {
  if (!value) return <span className="text-muted-foreground text-[11px]">—</span>;
  return (
    <span className="flex items-center gap-0.5" title={`Client rating: ${value}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className="h-3 w-3"
          style={{ fill: n <= value ? "#F2994A" : "transparent", color: n <= value ? "#F2994A" : "hsl(var(--muted-foreground))" }}
        />
      ))}
    </span>
  );
};

const riskLevel = (r: Row): "high" | "medium" | "low" => {
  if (r.open_alerts > 0) return "high";
  const daysSince = r.last_submission_at
    ? (Date.now() - new Date(r.last_submission_at).getTime()) / 86400000
    : 999;
  if (daysSince > 7) return "medium";
  return "low";
};

const AdminClientsTab = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [therapistFilter, setTherapistFilter] = useState<string>("all");
  const [riskFilter, setRiskFilter] = useState<string>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [edits, setEdits] = useState<Record<string, Partial<Row>>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [receiptId, setReceiptId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [deleteRow, setDeleteRow] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [consentLinkId, setConsentLinkId] = useState<string | null>(null);
  const [consentDownloadId, setConsentDownloadId] = useState<string | null>(null);
  const [referralLinkId, setReferralLinkId] = useState<string | null>(null);
  const [whatsappSalesId, setWhatsappSalesId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.rpc("admin_list_all_clients" as any);
    if (error) toast.error(error.message);
    setRows((data as Row[]) || []);
    setLoading(false);
  };
  useEffect(() => {
    load();
    const channel = supabase
      .channel("admin-client-consent-status")
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "therapist_clients" }, () => load())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const generateConsentLink = async (r: Row) => {
    setConsentLinkId(r.id);
    const { data, error } = await supabase.rpc("admin_generate_client_consent_token", { _client_id: r.id });
    setConsentLinkId(null);
    if (error || !data) return toast.error(error?.message || "Could not generate the consent link.");

    const url = `${window.location.origin}/consent/${data}`;
    const copied = await copyToClipboard(url);
    const isMinor = !!(r as any).is_minor;
    const parentName = (r as any).parent_name as string | undefined;
    const greet = isMinor && parentName ? parentName.split(" ")[0] : r.full_name.split(" ")[0];
    const message = encodeURIComponent(
      isMinor
        ? `Hi ${greet}, please review and sign the InnerSpark parent consent form for ${r.full_name} before the session with ${r.therapist_name}: ${url}`
        : `Hi ${greet}, please review and confirm your InnerSpark consent form before your session with ${r.therapist_name}: ${url}`,
    );
    const phone = ((isMinor && (r as any).parent_contact) || r.phone || "").replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank", "noopener,noreferrer");
    toast.success(copied ? "Consent link copied and WhatsApp opened" : "Consent link generated and WhatsApp opened");
  };

  const downloadSignedConsent = async (r: Row) => {
    if (!r.consent_signed || !r.consent_signed_at) {
      return toast.error("Consent is not signed yet.");
    }
    setConsentDownloadId(r.id);
    try {
      await downloadConsentPdf({
        clientName: r.full_name,
        therapistName: r.therapist_name,
        sessionType: r.session_type,
        sessionPriceUgx: r.amount_ugx,
        sessionMinutes: r.duration_mins || 60,
        consentSignedAt: r.consent_signed_at,
        isMinor: !!(r as any).is_minor,
        dateOfBirth: (r as any).date_of_birth ?? null,
        age: (r as any).age ?? null,
        parentName: (r as any).parent_name ?? null,
        parentRelationship: (r as any).parent_relationship ?? null,
        parentContact: (r as any).parent_contact ?? null,
        parentEmail: (r as any).parent_email ?? null,
        emergencyContactName: (r as any).emergency_contact_name ?? null,
        emergencyContactRelationship: (r as any).emergency_contact_relationship ?? null,
        emergencyContactPhone: (r as any).emergency_contact_phone ?? null,
      });
      toast.success("Consent form downloaded");
    } catch {
      toast.error("Could not download the consent form.");
    } finally {
      setConsentDownloadId(null);
    }
  };

  const generateReferralLink = async (r: Row) => {
    setReferralLinkId(r.id);
    const { data, error } = await supabase.rpc("admin_ensure_client_referral_link" as any, { _client_id: r.id });
    setReferralLinkId(null);
    if (error || !data) return toast.error(error?.message || "Could not create the referral link.");
    const url = `${window.location.origin}/book-therapist?ref=${data}`;
    const copied = await copyToClipboard(url);
    const message = encodeURIComponent(
      `Hi ${r.full_name.split(" ")[0]}, share this InnerSpark referral link. When someone books and pays for a session through it, you earn 5% off your next session: ${url}`,
    );
    const phone = (r.phone || "").replace(/[^0-9]/g, "");
    if (phone) window.open(`https://wa.me/${phone}?text=${message}`, "_blank", "noopener,noreferrer");
    toast.success(copied ? "Referral link copied (5% reward)" : "Referral link ready");
  };

  const therapists = useMemo(
    () => Array.from(new Map(rows.map((r) => [r.therapist_id, r.therapist_name])).entries()),
    [rows],
  );

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (therapistFilter !== "all" && r.therapist_id !== therapistFilter) return false;
      if (riskFilter !== "all" && riskLevel(r) !== riskFilter) return false;
      if (!s) return true;
      return (
        r.full_name.toLowerCase().includes(s) ||
        (r.email || "").toLowerCase().includes(s) ||
        (r.phone || "").toLowerCase().includes(s) ||
        r.therapist_name.toLowerCase().includes(s)
      );
    });
  }, [rows, search, therapistFilter, riskFilter]);

  useEffect(() => { setPage(1); }, [search, therapistFilter, riskFilter, pageSize]);

  const counts = useMemo(() => ({
    newClients: filtered.filter((r) => (r.client_type || "new") !== "returning").length,
    returning: filtered.filter((r) => r.client_type === "returning").length,
  }), [filtered]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageRows = useMemo(
    () => filtered.slice((page - 1) * pageSize, page * pageSize),
    [filtered, page, pageSize],
  );

  const val = <K extends keyof Row>(r: Row, k: K): Row[K] =>
    (edits[r.id] && k in edits[r.id]! ? (edits[r.id] as Row)[k] : r[k]);

  const setVal = (id: string, k: keyof Row, v: any) =>
    setEdits((e) => ({ ...e, [id]: { ...e[id], [k]: v } }));

  const saveRow = async (r: Row) => {
    setSavingId(r.id);
    const e = edits[r.id] || {};
    const identityChanged = ["full_name", "phone", "email", "country"].some((key) => key in e);
    if (identityChanged) {
      const { error: identityError } = await supabase.rpc("admin_update_client_identity" as any, {
        _client_id: r.id,
        _full_name: val(r, "full_name"),
        _phone: val(r, "phone") || null,
        _email: val(r, "email") || null,
        _country: val(r, "country") || null,
      });
      if (identityError) {
        setSavingId(null);
        return toast.error(identityError.message);
      }
    }
    const amount = Number(val(r, "amount_ugx") || 0);
    const therapistShare = e.therapist_share_ugx ?? r.therapist_share_ugx ?? (amount ? Math.round(amount * 0.85) : null);
    const { error } = await supabase.rpc("admin_update_client_tracker" as any, {
      _client_id: r.id,
      _session_type: val(r, "session_type") ?? null,
      _duration_mins: val(r, "duration_mins") ? Number(val(r, "duration_mins")) : null,
      _session_rating: val(r, "session_rating") ? Number(val(r, "session_rating")) : null,
      _next_session_date: toDateInput(val(r, "next_session_date") as string) || null,
      _would_rebook: val(r, "would_rebook") ?? null,
      _amount_ugx: amount || null,
      _therapist_share_ugx: therapistShare,
      _innerspark_share_ugx: amount ? amount - Number(therapistShare || 0) : null,
      _paid_status: val(r, "paid_status") ?? null,
      _last_session_date: toDateInput(val(r, "last_session_date") as string) || null,
      _country: val(r, "country") ?? null,
      _receipt_number: r.receipt_number,
      _receipt_url: r.receipt_url,
      _client_type: val(r, "client_type") ?? null,
    });
    setSavingId(null);
    if (error) return toast.error(error.message);
    toast.success("Session saved · finance updated");
    const nowPaid = (val(r, "paid_status") as string) === "paid";
    const wasPaid = r.paid_status === "paid";
    setEdits((prev) => { const n = { ...prev }; delete n[r.id]; return n; });
    if (nowPaid && !wasPaid && r.email) {
      await emailReceipt({ ...r, ...e, paid_status: "paid" } as Row, { silent: false, whatsapp: false, download: false });
    }
    load();
  };

  const sendToWhatsappSales = async (r: Row) => {
    const amount = Number(val(r, "amount_ugx") || 0);
    const paidStatus = val(r, "paid_status") as string;
    if (paidStatus !== "paid") return toast.error("Mark the client Paid first.");
    if (amount <= 0) return toast.error("Enter the amount paid first.");

    const sessionDate = toDateInput(val(r, "last_session_date") as string) || new Date().toISOString().slice(0, 10);
    const paidAt = `${sessionDate}T12:00:00+03:00`;
    const phoneDigits = (r.phone || "").replace(/[^0-9]/g, "");
    const fallbackReference = `ISA-${r.id.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
    setWhatsappSalesId(r.id);

    try {
      const { data: currentData, error: listError } = await supabase.rpc("admin_list_ad_sales_leads" as any);
      if (listError) throw listError;
      const current = ((currentData as any[]) || []).find((lead) =>
        phoneDigits && String(lead.phone || "").replace(/[^0-9]/g, "") === phoneDigits,
      );

      let salesLead = current;
      if (!salesLead) {
        const { error: createError } = await supabase.rpc("create_ad_sales_lead" as any, {
          _lead_reference: fallbackReference,
          _name: r.full_name,
          _email: r.email || null,
          _phone: r.phone || null,
          _booking_type: (val(r, "session_type") as string) || null,
          _session_format: null,
          _expected_value_ugx: amount,
          _landing_path: "/admin/clients",
          _gclid: null,
          _gbraid: null,
          _wbraid: null,
          _utm_source: "whatsapp",
          _utm_medium: "manual",
          _utm_campaign: null,
          _utm_content: (val(r, "country") as string) || null,
          _utm_term: null,
        });
        if (createError) throw createError;

        const { data: refreshedData, error: refreshError } = await supabase.rpc("admin_list_ad_sales_leads" as any);
        if (refreshError) throw refreshError;
        salesLead = ((refreshedData as any[]) || []).find((lead) => lead.lead_reference === fallbackReference);
      }

      if (!salesLead?.id) throw new Error("The WhatsApp Sales record could not be found.");
      const { error: updateError } = await supabase.rpc("admin_update_ad_sales_lead" as any, {
        _id: salesLead.id,
        _status: "paid",
        _paid_amount_ugx: amount,
        _paid_at: paidAt,
      });
      if (updateError) throw updateError;
      toast.success(`${r.full_name} sent to WhatsApp Sales (${salesLead.lead_reference})`);
    } catch (error: any) {
      toast.error(error?.message || "Could not send this client to WhatsApp Sales.");
    } finally {
      setWhatsappSalesId(null);
    }
  };

  const buildAndSend = async (
    r: Row,
    opts: { whatsapp: boolean; download: boolean; silent?: boolean },
  ) => {
    const amount = Number(val(r, "amount_ugx") || 0);
    if (!amount) return toast.error("Add the session amount first.");
    setReceiptId(r.id);
    const receiptNumber = r.receipt_number || makeReceiptNumber();
    const { doc, base64 } = await buildReceiptPdf({
      receiptNumber,
      clientName: r.full_name,
      clientCode: r.client_code,
      clientPhone: r.phone,
      clientEmail: r.email,
      therapistName: r.therapist_name,
      sessionDate: toDateInput(val(r, "last_session_date") as string) || new Date().toISOString().slice(0, 10),
      sessionType: val(r, "session_type") as string,
      durationMins: val(r, "duration_mins") as number,
      amountUgx: amount,
      paidStatus: (val(r, "paid_status") as string) || "paid",
    });
    if (opts.download) doc.save(`${receiptNumber}.pdf`);

    const { data, error } = await supabase.functions.invoke("send-receipt-email", {
      body: {
        recipient_email: r.email,
        recipient_name: r.full_name,
        pdf_base64: base64,
        receipt_number: receiptNumber,
        amount_ugx: amount,
        session_type: val(r, "session_type"),
        session_date: toDateInput(val(r, "last_session_date") as string) || null,
        client_id: r.id,
        send_email: !!r.email,
      },
    });
    setReceiptId(null);
    if (error) return toast.error(error.message);

    const url = ((data as any)?.signed_url || (data as any)?.receipt_url) as string | undefined;
    if (opts.whatsapp && url && r.phone) {
      const msg = encodeURIComponent(
        `Hi ${r.full_name.split(" ")[0]}, here is your InnerSpark receipt ${receiptNumber} for ${fmtUGX(amount)}: ${url}`,
      );
      window.open(`https://wa.me/${r.phone.replace(/[^0-9]/g, "")}?text=${msg}`, "_blank");
    } else if (opts.whatsapp && url) {
      await navigator.clipboard.writeText(url).catch(() => {});
      toast.success("Receipt link copied");
    }
    if (!opts.silent) toast.success(r.email ? "Receipt generated and emailed" : "Receipt generated");
    load();
  };

  const generateReceipt = (r: Row) => buildAndSend(r, { whatsapp: true, download: true });
  const emailReceipt = (r: Row, o?: { silent?: boolean; whatsapp?: boolean; download?: boolean }) => {
    if (!r.email) return toast.error("This client has no email address.");
    return buildAndSend(r, { whatsapp: o?.whatsapp ?? false, download: o?.download ?? false, silent: o?.silent });
  };

  const toggleTherapistPaid = async (r: Row, paid: boolean) => {
    setPayingId(r.id);
    const { error } = await supabase.rpc("admin_set_therapist_paid" as any, { _client_id: r.id, _paid: paid });
    setPayingId(null);
    if (error) return toast.error(error.message);
    toast.success(paid ? "Therapist payout recorded in Finance (cash out)" : "Payout reversed — expense removed");
    load();
  };

  const confirmDelete = async () => {
    if (!deleteRow) return;
    setDeleting(true);
    // Withdraw the client's stored receipt first so links already shared stop working.
    if (deleteRow.receipt_number || (deleteRow as any).receipt_url) {
      const { error: revokeError } = await supabase.functions.invoke("send-receipt-email", {
        body: { action: "revoke", client_id: deleteRow.id },
      });
      if (revokeError) {
        setDeleting(false);
        return toast.error("Could not withdraw this client's receipt, so the client was not deleted. Please try again.");
      }
    }
    const { error } = await supabase.rpc("admin_delete_client" as any, { _client_id: deleteRow.id });
    setDeleting(false);
    setDeleteRow(null);
    if (error) return toast.error(error.message);
    toast.success("Client deleted");
    load();
  };

  const sheetRows = () =>
    filtered.map((r, i) => ({
      "#": i + 1,
      "Session Date": r.last_session_date || "",
      "Client Name": r.full_name,
      "Client Code": r.client_code || "",
      "Client Type": r.client_type || "new",
      "Client Number": r.phone || "",
      Email: r.email || "",
      Country: r.country || "",
      "Therapist Name": r.therapist_name,
      "Presenting Concern": r.presenting_concern || "",
      "Session Type": r.session_type || "",
      "Duration (mins)": r.duration_mins ?? "",
      "Session Rating": r.session_rating ?? "",
      "Next Session": r.next_session_date || "",
      "Would Rebook": r.would_rebook === null ? "" : r.would_rebook ? "Yes" : "No",
      "Amount UGX": r.amount_ugx ?? "",
      "Therapist UGX": r.therapist_share_ugx ?? "",
      "InnerSpark UGX": r.innerspark_share_ugx ?? "",
      "Client Paid": r.paid_status || "",
      "Therapist Paid": r.therapist_paid ? "Yes" : "No",
      "Receipt No.": r.receipt_number || "",
    }));

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(sheetRows());
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sessions");
    XLSX.writeFile(wb, `therapy-session-tracker-${new Date().toISOString().slice(0, 10)}.xlsx`);
  };

  const exportCsv = () => {
    const header = ["#", "Session Date", "Client Name", "Client Code", "Client Type", "Client Number", "Email", "Country", "Therapist Name", "Presenting Concern", "Session Type", "Duration (mins)", "Session Rating", "Next Session", "Would Rebook", "Amount UGX", "Therapist UGX", "InnerSpark UGX", "Paid", "Receipt No."];
    const lines = filtered.map((r, i) => [
      i + 1, r.last_session_date || "", r.full_name, r.client_code || "", r.client_type || "new", r.phone || "", r.email || "",
      r.country || "", r.therapist_name, r.presenting_concern || "", r.session_type || "",
      r.duration_mins ?? "", r.session_rating ?? "", r.next_session_date || "",
      r.would_rebook === null ? "" : r.would_rebook ? "Yes" : "No",
      r.amount_ugx ?? "", r.therapist_share_ugx ?? "", r.innerspark_share_ugx ?? "",
      r.paid_status || "", r.receipt_number || "",
    ]);
    const csv = [header, ...lines].map((row) => row.map((c) => csvSafeCell(c)).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = `all-clients-${Date.now()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center flex-wrap gap-3">
            <div>
              <CardTitle className="text-lg">Therapy Session Tracker</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Every client across every therapist · edit inline, save to post income to Finance ({filtered.length} of {rows.length})</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                <Badge variant="secondary" className="text-[11px]">New clients: {counts.newClients}</Badge>
                <Badge variant="secondary" className="text-[11px]">Returning clients: {counts.returning}</Badge>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => setAddOpen(true)}><Plus className="h-4 w-4 mr-1" /> Add client</Button>
              <Button variant="outline" size="sm" onClick={exportExcel}><FileSpreadsheet className="h-4 w-4 mr-1" /> Excel</Button>
              <Button variant="outline" size="sm" onClick={exportCsv}><Download className="h-4 w-4 mr-1" /> CSV</Button>
              <Button variant="outline" size="sm" onClick={load}>Refresh</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2 flex-wrap">
            <Input placeholder="Search name, email, phone, therapist…" value={search} onChange={(e) => setSearch(e.target.value)} className="max-w-sm" />
            <Select value={therapistFilter} onValueChange={setTherapistFilter}>
              <SelectTrigger className="w-56"><SelectValue placeholder="All therapists" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All therapists</SelectItem>
                {therapists.map(([id, name]) => <SelectItem key={id} value={id}>{name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-40"><SelectValue placeholder="Risk" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any risk</SelectItem>
                <SelectItem value="high">High risk</SelectItem>
                <SelectItem value="medium">Medium risk</SelectItem>
                <SelectItem value="low">Low risk</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {loading ? (
            <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : (
            <div className="overflow-x-auto rounded-lg border">
              <Table className="min-w-[1020px] text-xs">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    {["#", "Date", "Client", "Therapist", "Session type", "Amount", "Payment", "Consent", "Rating", "Risk", ""].map((h, hi) => (
                      <TableHead key={hi} className="whitespace-nowrap text-[11px] h-9">{h}</TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pageRows.map((r, idx) => {
                    const i = (page - 1) * pageSize + idx;
                    const risk = riskLevel(r);
                    const dirty = !!edits[r.id];
                    const open = expandedId === r.id;
                    const amount = Number(val(r, "amount_ugx") || 0);
                    const tShare = Number(val(r, "therapist_share_ugx") ?? (amount ? Math.round(amount * 0.85) : 0));
                    const paid = (val(r, "paid_status") as string) || "";
                    const clientType = (val(r, "client_type") as string) || "new";
                    return (
                      <Fragment key={r.id}>
                        <TableRow className={dirty ? "bg-primary/5" : open ? "bg-muted/30" : undefined}>
                          <TableCell className="text-muted-foreground">{i + 1}</TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-0.5 min-w-[138px]">
                              <div className="relative">
                                <Calendar className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                                <Input
                                  type="date"
                                  title="Session date — click to change"
                                  className="h-8 w-[138px] text-xs pl-7 pr-1 [color-scheme:light] dark:[color-scheme:dark] cursor-pointer"
                                  value={toDateInput(val(r, "last_session_date") as string)}
                                  onChange={(e) => setVal(r.id, "last_session_date", e.target.value || null)}
                                />
                              </div>
                              {toDateInput(val(r, "last_session_date") as string) ? (
                                <span className="text-[10px] text-muted-foreground pl-1">{fmtDMY(val(r, "last_session_date") as string)}</span>
                              ) : (
                                <span className="text-[10px] text-amber-600 pl-1">Set date</span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="min-w-[170px]">
                              <button className="font-medium hover:underline text-left" onClick={() => setSelectedId(r.id)}>{r.full_name}</button>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                <Badge variant={clientType === "returning" ? "default" : "secondary"} className="text-[10px] px-1.5 py-0">
                                  {clientType === "returning" ? "Returning" : "New"}
                                </Badge>
                                <span className="font-mono text-[10px] text-muted-foreground">{r.client_code || "—"}</span>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-muted-foreground">{r.therapist_name}</TableCell>
                          <TableCell>
                            <Select value={normalizeSessionType(val(r, "session_type") as string) || ""} onValueChange={(v) => setVal(r.id, "session_type", v)}>
                              <SelectTrigger className="h-8 w-[158px] text-xs"><SelectValue placeholder="Needs review" /></SelectTrigger>
                              <SelectContent>{SESSION_TYPES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Input type="number" className="h-8 w-[88px] text-xs" placeholder="0" value={(val(r, "amount_ugx") as number) ?? ""} onChange={(e) => setVal(r.id, "amount_ugx", e.target.value)} />
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-1">
                              <Select value={paid} onValueChange={(v) => setVal(r.id, "paid_status", v)}>
                                <SelectTrigger className="h-8 w-[92px] text-xs"><SelectValue placeholder="—" /></SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="paid">Paid</SelectItem>
                                  <SelectItem value="pending">Pending</SelectItem>
                                  <SelectItem value="waived">Waived</SelectItem>
                                </SelectContent>
                              </Select>
                              <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                                Therapist: {r.therapist_paid ? "paid out" : "unpaid"}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={r.consent_signed ? "default" : "outline"} className="whitespace-nowrap text-[10px]">
                              {r.consent_signed ? <CheckCircle2 className="mr-1 h-3 w-3" /> : <Clock3 className="mr-1 h-3 w-3" />}
                              {r.consent_signed ? "Signed" : "Pending"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-0.5 w-[70px]">
                              <RatingStars value={val(r, "session_rating") as number | null} />
                              {val(r, "would_rebook") !== null && val(r, "would_rebook") !== undefined && (
                                <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                                  {val(r, "would_rebook") ? "Would rebook" : "No rebook"}
                                </span>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={risk === "high" ? "destructive" : risk === "medium" ? "outline" : "secondary"} className="text-[10px]">
                              {r.open_alerts > 0 && <AlertOctagon className="h-3 w-3 mr-1" />}
                              {risk}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1 justify-end">
                              <Button size="sm" variant="outline" onClick={() => setExpandedId(open ? null : r.id)} title="Edit client details">
                                <Pencil className="h-4 w-4 mr-1" /> Edit
                              </Button>
                              {dirty && (
                                <Button size="sm" disabled={savingId === r.id} onClick={() => saveRow(r)} title="Save client and session">
                                  {savingId === r.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                                </Button>
                              )}
                              {paid === "paid" && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  disabled={whatsappSalesId === r.id}
                                  onClick={() => sendToWhatsappSales(r)}
                                  title="Send paid client to WhatsApp Sales"
                                >
                                  {whatsappSalesId === r.id ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <MessageCircle className="h-4 w-4 mr-1" />}
                                  To Sales
                                </Button>
                              )}
                              <Button size="sm" variant="ghost" onClick={() => setExpandedId(open ? null : r.id)} title={open ? "Hide details" : "Show all details"}>
                                {open ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>

                        {open && (
                          <TableRow className="bg-muted/20 hover:bg-muted/20">
                            <TableCell colSpan={11} className="p-4">
                              <div className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Contact</p>
                                  <div>
                                    <Label className="text-[11px] text-muted-foreground">Client name</Label>
                                    <Input className="h-8 text-xs mt-1" value={(val(r, "full_name") as string) || ""} onChange={(e) => setVal(r.id, "full_name", e.target.value)} />
                                  </div>
                                  <div>
                                    <Label className="text-[11px] text-muted-foreground">Phone</Label>
                                    <Input className="h-8 text-xs mt-1" value={(val(r, "phone") as string) || ""} onChange={(e) => setVal(r.id, "phone", e.target.value)} />
                                  </div>
                                  <div>
                                    <Label className="text-[11px] text-muted-foreground">Email</Label>
                                    <Input type="email" className="h-8 text-xs mt-1" value={(val(r, "email") as string) || ""} onChange={(e) => setVal(r.id, "email", e.target.value)} />
                                  </div>
                                  <div>
                                    <Label className="text-[11px] text-muted-foreground">Country</Label>
                                    <Input className="h-8 text-xs mt-1" placeholder="Uganda" value={(val(r, "country") as string) || ""} onChange={(e) => setVal(r.id, "country", e.target.value)} />
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Session detail</p>
                                  <div className="grid grid-cols-2 gap-2">
                                    <div>
                                      <Label className="text-[11px] text-muted-foreground">Session date (dd/mm/yyyy)</Label>
                                      <Input
                                        type="date"
                                        className="h-8 text-xs mt-1 cursor-pointer"
                                        value={toDateInput(val(r, "last_session_date") as string)}
                                        onChange={(e) => setVal(r.id, "last_session_date", e.target.value || null)}
                                      />
                                      {toDateInput(val(r, "last_session_date") as string) && (
                                        <p className="text-[10px] text-muted-foreground mt-0.5">{fmtDMY(val(r, "last_session_date") as string)}</p>
                                      )}
                                    </div>
                                    <div>
                                      <Label className="text-[11px] text-muted-foreground">Next session</Label>
                                      <Input
                                        type="date"
                                        className="h-8 text-xs mt-1 cursor-pointer"
                                        value={toDateInput(val(r, "next_session_date") as string)}
                                        onChange={(e) => setVal(r.id, "next_session_date", e.target.value || null)}
                                      />
                                      {toDateInput(val(r, "next_session_date") as string) && (
                                        <p className="text-[10px] text-muted-foreground mt-0.5">{fmtDMY(val(r, "next_session_date") as string)}</p>
                                      )}
                                    </div>
                                    <div>
                                      <Label className="text-[11px] text-muted-foreground">Client type</Label>
                                      <Select value={clientType} onValueChange={(v) => setVal(r.id, "client_type", v)}>
                                        <SelectTrigger className="h-8 text-xs mt-1"><SelectValue /></SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="new">New</SelectItem>
                                          <SelectItem value="returning">Returning</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div>
                                      <Label className="text-[11px] text-muted-foreground">Duration (mins)</Label>
                                      <Input type="number" className="h-8 text-xs mt-1" value={(val(r, "duration_mins") as number) ?? ""} onChange={(e) => setVal(r.id, "duration_mins", e.target.value)} />
                                    </div>
                                    <div>
                                      <Label className="text-[11px] text-muted-foreground">Rating (1–5) · auto from client feedback</Label>
                                      <Input type="number" min={1} max={5} className="h-8 text-xs mt-1" value={(val(r, "session_rating") as number) ?? ""} onChange={(e) => setVal(r.id, "session_rating", e.target.value)} />
                                    </div>
                                    <div className="col-span-2">
                                      <Label className="text-[11px] text-muted-foreground">Would rebook</Label>
                                      <Select value={val(r, "would_rebook") === null || val(r, "would_rebook") === undefined ? "" : val(r, "would_rebook") ? "yes" : "no"} onValueChange={(v) => setVal(r.id, "would_rebook", v === "yes")}>
                                        <SelectTrigger className="h-8 text-xs mt-1"><SelectValue placeholder="—" /></SelectTrigger>
                                        <SelectContent><SelectItem value="yes">Yes</SelectItem><SelectItem value="no">No</SelectItem></SelectContent>
                                      </Select>
                                    </div>
                                  </div>
                                  <div>
                                    <p className="text-[11px] text-muted-foreground">Presenting concern</p>
                                    <p className="whitespace-pre-wrap leading-relaxed">{r.presenting_concern || "—"}</p>
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Money & actions</p>
                                  <div>
                                    <Label className="text-[11px] text-muted-foreground">Therapist share (UGX)</Label>
                                    <Input type="number" className="h-8 text-xs mt-1" value={(val(r, "therapist_share_ugx") as number) ?? (amount ? Math.round(amount * 0.85) : "")} onChange={(e) => setVal(r.id, "therapist_share_ugx", e.target.value)} />
                                  </div>
                                  <p><span className="text-muted-foreground">InnerSpark share:</span> {amount ? fmtUGX(amount - tShare) : "—"}</p>
                                  <p>
                                    <span className="text-muted-foreground">Consent:</span>{" "}
                                    {r.consent_signed
                                      ? `Signed${r.consent_signed_at ? ` · ${new Date(r.consent_signed_at).toLocaleString("en-UG")}` : ""}`
                                      : "Pending"}
                                  </p>
                                  <div className="flex items-center gap-2">
                                    <Switch checked={!!r.therapist_paid} disabled={payingId === r.id} onCheckedChange={(v) => toggleTherapistPaid(r, v)} />
                                    <span className="text-[11px] text-muted-foreground">{r.therapist_paid ? "Therapist paid out" : "Therapist unpaid"}</span>
                                  </div>
                                  <div className="flex flex-wrap gap-1 pt-1">
                                    <Button size="sm" variant={dirty ? "default" : "outline"} disabled={!dirty || savingId === r.id} onClick={() => saveRow(r)}>
                                      {savingId === r.id ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Save className="h-4 w-4 mr-1" />}Save
                                    </Button>
                                    <Button size="sm" variant="outline" disabled={receiptId === r.id} onClick={() => generateReceipt(r)}>
                                      {receiptId === r.id ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Receipt className="h-4 w-4 mr-1" />}Receipt
                                    </Button>
                                    <Button size="sm" variant="outline" disabled={receiptId === r.id || !r.email} onClick={() => emailReceipt(r)}>
                                      <Mail className="h-4 w-4 mr-1" />Email
                                    </Button>
                                    <Button size="sm" variant="outline" disabled={consentLinkId === r.id} onClick={() => generateConsentLink(r)}>
                                      {consentLinkId === r.id ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Link2 className="h-4 w-4 mr-1" />}
                                      Consent link
                                    </Button>
                                    {r.consent_signed && r.consent_signed_at && (
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        disabled={consentDownloadId === r.id}
                                        onClick={() => downloadSignedConsent(r)}
                                        title="Download signed consent PDF for archives"
                                      >
                                        {consentDownloadId === r.id ? (
                                          <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                        ) : (
                                          <Download className="h-4 w-4 mr-1" />
                                        )}
                                        Consent PDF
                                      </Button>
                                    )}
                                    <ClientSetupInviteButton clientId={r.id} clientName={r.full_name} />
                                    <Button size="sm" variant="outline" disabled={referralLinkId === r.id} onClick={() => generateReferralLink(r)}>
                                      {referralLinkId === r.id ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Link2 className="h-4 w-4 mr-1" />}
                                      5% referral link
                                    </Button>
                                    {r.receipt_url && (
                                      <Button size="sm" variant="outline" onClick={() => window.open(`https://wa.me/${(r.phone || "").replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Your InnerSpark receipt: ${r.receipt_url}`)}`, "_blank")}>
                                        <MessageCircle className="h-4 w-4 mr-1" />WhatsApp
                                      </Button>
                                    )}
                                    <Button size="sm" variant="outline" onClick={() => setSelectedId(r.id)}>
                                      <Eye className="h-4 w-4 mr-1" />Full profile
                                    </Button>
                                    <Button size="sm" variant="outline" className="text-destructive" onClick={() => setDeleteRow(r)}>
                                      <Trash2 className="h-4 w-4 mr-1" />Delete
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                          </TableRow>
                        )}
                      </Fragment>
                    );
                  })}
                </TableBody>
              </Table>
              {filtered.length === 0 && <p className="text-center text-muted-foreground py-8 text-sm">No clients match these filters.</p>}
            </div>

          )}

          {!loading && filtered.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>
                  Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} entries
                </span>
                <Select value={String(pageSize)} onValueChange={(v) => setPageSize(Number(v))}>
                  <SelectTrigger className="h-8 w-[110px] text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {[10, 25, 50, 100].map((n) => <SelectItem key={n} value={String(n)}>{n} / page</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-xs">Page {page} of {totalPages}</span>
                <Button size="sm" variant="outline" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <AddClientDialog open={addOpen} onOpenChange={setAddOpen} onCreated={load} />

      <AlertDialog open={!!deleteRow} onOpenChange={(o) => !o && setDeleteRow(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {deleteRow?.full_name}?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the client, their assignments and submissions. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction disabled={deleting} onClick={(e) => { e.preventDefault(); confirmDelete(); }}>
              {deleting ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AdminClientDetailDialog clientId={selectedId} onClose={() => setSelectedId(null)} />
    </div>
  );
};

export default AdminClientsTab;