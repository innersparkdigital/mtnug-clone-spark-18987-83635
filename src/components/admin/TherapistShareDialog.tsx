import { useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Download, Copy, Send, MessageCircle, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const SITE = "https://innersparkafrica.com";

export type ShareProfile = {
  id: string;
  name: string;
  title: string;
  photoUrl: string | null;
  experienceYears?: number | null;
  specialties: string[];
  languages: string[];
  sessionOptions: string[];
  country?: string | null;
  videoFee?: number | null;
  /** Path on the public site the client opens, for example /specialists/<id> */
  profilePath: string;
  /** True only when the licence has been checked. Controls the Licensed badge default. */
  licensed?: boolean;
  /** specialists.id, used to read real client reviews. Leave out when there are none. */
  reviewSpecialistId?: string;
};

type SessionKind = "Video" | "Chat" | "Voice";
const KINDS: SessionKind[] = ["Video", "Chat", "Voice"];
const CODES: { label: string; code: string }[] = [
  { label: "Uganda +256", code: "256" },
  { label: "Kenya +254", code: "254" },
  { label: "Tanzania +255", code: "255" },
  { label: "Number already has country code", code: "" },
];

const money = (n: number) => `UGX ${Math.round(n).toLocaleString("en-US")}`;

const toDataUrl = async (url: string): Promise<string | null> => {
  try {
    const r = await fetch(url, { mode: "cors" });
    if (!r.ok) return null;
    const b = await r.blob();
    return await new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(fr.result as string);
      fr.onerror = rej;
      fr.readAsDataURL(b);
    });
  } catch {
    return null;
  }
};

const initials = (n: string) => n.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase();

export default function TherapistShareDialog({
  profile, open, onOpenChange,
}: { profile: ShareProfile | null; open: boolean; onOpenChange: (o: boolean) => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [kind, setKind] = useState<SessionKind>("Video");
  const [fee, setFee] = useState("");
  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("256");
  const [showExp, setShowExp] = useState(true);
  const [showLang, setShowLang] = useState(true);
  const [showSpec, setShowSpec] = useState(true);
  const [showLicensed, setShowLicensed] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState<{ avg: number; count: number } | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const link = profile ? `${SITE}${profile.profilePath}` : SITE;

  // Reset the form each time a different therapist is opened.
  useEffect(() => {
    if (!profile || !open) return;
    setShowLicensed(!!profile.licensed);
    setKind(profile.sessionOptions.map((s) => s.toLowerCase()).includes("video") || profile.sessionOptions.length === 0 ? "Video" : "Chat");
    setShowRating(false);
    setRating(null);
    setPhoto(null);
    let cancelled = false;
    (async () => {
      if (profile.photoUrl) {
        const d = await toDataUrl(profile.photoUrl);
        if (!cancelled) setPhoto(d);
      }
      if (profile.reviewSpecialistId) {
        const { data } = await supabase.from("specialist_reviews").select("rating").eq("specialist_id", profile.reviewSpecialistId);
        if (!cancelled && data && data.length > 0) {
          const avg = data.reduce((s: number, r: any) => s + Number(r.rating || 0), 0) / data.length;
          setRating({ avg, count: data.length });
          setShowRating(true);
        }
      }
    })();
    return () => { cancelled = true; };
  }, [profile?.id, open]);

  // Default fee follows the session kind. It stays editable.
  useEffect(() => {
    if (!profile) return;
    if (kind === "Chat") setFee(money(30000));
    else setFee(money(profile.videoFee && profile.videoFee > 0 ? profile.videoFee : 75000));
  }, [kind, profile?.id]);

  const introName = clientName.trim() ? clientName.trim().split(" ")[0] : "";
  const defaultMessage = useMemo(() => {
    if (!profile) return "";
    const langs = profile.languages.length ? `\nLanguages: ${profile.languages.join(", ")}` : "";
    return (
      `Hello${introName ? ` ${introName}` : ""},\n\n` +
      `Here is a therapist who can support you:\n` +
      `*${profile.name}*, ${profile.title}\n` +
      `${kind} session: ${fee}` +
      `${langs}\n\n` +
      `See the full profile and book here:\n${link}\n\n` +
      `Everything you share is confidential. Reply here if you would like help choosing a time.`
    );
  }, [profile, introName, kind, fee, link]);

  useEffect(() => { setMessage(defaultMessage); }, [defaultMessage]);

  if (!profile) return null;

  const digits = phone.replace(/\D/g, "");
  const waNumber = (() => {
    if (!digits) return "";
    if (!code) return digits;
    return digits.startsWith("0") ? code + digits.slice(1) : (digits.startsWith(code) ? digits : code + digits);
  })();
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

  const makeBlob = async (): Promise<Blob | null> => {
    if (!cardRef.current) return null;
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(cardRef.current, { scale: 2, backgroundColor: null, useCORS: true });
    return await new Promise((res) => canvas.toBlob((b) => res(b), "image/png"));
  };

  const fileName = `${profile.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-profile.png`;

  const download = async () => {
    setBusy(true);
    try {
      const blob = await makeBlob();
      if (!blob) throw new Error("Could not make the image");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (e: any) {
      toast({ title: "Could not create the card", description: e?.message, variant: "destructive" });
    }
    setBusy(false);
  };

  const copyImage = async () => {
    setBusy(true);
    try {
      const blob = await makeBlob();
      if (!blob) throw new Error("Could not make the image");
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      toast({ title: "Card copied", description: "Paste it into the WhatsApp chat with Ctrl+V." });
    } catch {
      toast({ title: "Copy is not supported here", description: "Use Download card, then attach it in WhatsApp.", variant: "destructive" });
    }
    setBusy(false);
  };

  const shareCard = async () => {
    setBusy(true);
    try {
      const blob = await makeBlob();
      if (!blob) throw new Error("Could not make the image");
      const file = new File([blob], fileName, { type: "image/png" });
      const nav: any = navigator;
      if (nav.canShare && nav.canShare({ files: [file] })) {
        await nav.share({ files: [file], text: message });
      } else {
        toast({ title: "Sharing images is not supported on this device", description: "Use Download card, then open WhatsApp and attach it.", variant: "destructive" });
      }
    } catch (e: any) {
      if (e?.name !== "AbortError") toast({ title: "Could not share", description: e?.message, variant: "destructive" });
    }
    setBusy(false);
  };

  const copyMessage = async () => {
    try { await navigator.clipboard.writeText(message); toast({ title: "Message copied" }); }
    catch { toast({ title: "Could not copy", variant: "destructive" }); }
  };

  const chips = profile.specialties.slice(0, 4);
  const feeNote = profile.country && profile.country.toLowerCase() !== "uganda" ? `Fee shown is editable. This therapist is listed under ${profile.country}, so confirm the price for the client's country.` : "";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Share {profile.name} on WhatsApp</DialogTitle>
          <DialogDescription>Build a profile card, check the preview, then send the picture and message to the client.</DialogDescription>
        </DialogHeader>

        <div className="grid md:grid-cols-[360px_1fr] gap-6">
          {/* Card preview. Everything inside is inline-styled so the picture matches the preview exactly. */}
          <div className="flex justify-center">
            <div ref={cardRef} style={{ width: 340, background: "#ffffff", borderRadius: 18, overflow: "hidden", fontFamily: "Arial, Helvetica, sans-serif", color: "#111827", border: "1px solid #e5e7eb" }}>
              <div style={{ background: "#4A90A4", color: "#fff", padding: "10px 16px", fontSize: 13, fontWeight: 700, letterSpacing: 0.3 }}>InnerSpark Africa</div>
              <div style={{ position: "relative", height: 240, background: photo ? `#e5e7eb url(${photo}) center top / cover no-repeat` : "linear-gradient(135deg,#4A90A4,#1F2937)" }}>
                {!photo && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 72, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>{initials(profile.name)}</div>}
                {showLicensed && <div style={{ position: "absolute", top: 12, left: 12, background: "#fff", color: "#065f46", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 999 }}>Licensed therapist</div>}
                {showRating && rating && <div style={{ position: "absolute", right: 12, bottom: 12, background: "rgba(17,24,39,0.85)", color: "#fff", fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 999 }}>{`\u2605 ${rating.avg.toFixed(1)} (${rating.count})`}</div>}
              </div>
              <div style={{ padding: "16px 16px 14px" }}>
                <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2 }}>{profile.name}</div>
                <div style={{ fontSize: 13, color: "#4b5563", marginTop: 4 }}>{profile.title}</div>

                <div style={{ background: "#f3f4f6", borderRadius: 12, padding: "10px 12px", marginTop: 12, fontSize: 12.5, lineHeight: 1.9 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#6b7280" }}>Session type</span><b>{kind} session</b></div>
                  {showExp && !!profile.experienceYears && <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#6b7280" }}>Experience</span><b>{profile.experienceYears} years</b></div>}
                  {showLang && profile.languages.length > 0 && <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><span style={{ color: "#6b7280" }}>Languages</span><b style={{ textAlign: "right" }}>{profile.languages.slice(0, 4).join(", ")}</b></div>}
                </div>

                {showSpec && chips.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                    {chips.map((c) => <span key={c} style={{ background: "#e0f2f7", color: "#1f5f73", fontSize: 11, fontWeight: 600, padding: "4px 10px", borderRadius: 999 }}>{c}</span>)}
                  </div>
                )}

                <div style={{ background: "#FEF3C7", borderRadius: 12, padding: "10px 12px", marginTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 11, color: "#92400e" }}>Session fee</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: "#111827" }}>{fee || "Ask us"}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "#92400e", textAlign: "right" }}>Pay by Mobile Money<br />or card</div>
                </div>

                <div style={{ background: "#F59E0B", color: "#111827", textAlign: "center", fontWeight: 700, fontSize: 14, padding: "11px 0", borderRadius: 10, marginTop: 12 }}>Book on innersparkafrica.com</div>
                <div style={{ fontSize: 10.5, color: "#6b7280", textAlign: "center", marginTop: 8 }}>Confidential. Online video, voice and chat therapy.</div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Session type</Label>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3" value={kind} onChange={(e) => setKind(e.target.value as SessionKind)}>
                  {KINDS.map((k) => <option key={k} value={k}>{k}</option>)}
                </select>
              </div>
              <div>
                <Label>Fee shown on the card</Label>
                <Input value={fee} onChange={(e) => setFee(e.target.value)} />
              </div>
            </div>
            {feeNote && <p className="text-xs text-amber-700">{feeNote}</p>}

            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <label className="flex items-center gap-2"><Switch checked={showExp} onCheckedChange={setShowExp} />Show experience</label>
              <label className="flex items-center gap-2"><Switch checked={showLang} onCheckedChange={setShowLang} />Show languages</label>
              <label className="flex items-center gap-2"><Switch checked={showSpec} onCheckedChange={setShowSpec} />Show specialities</label>
              <label className="flex items-center gap-2"><Switch checked={showLicensed} onCheckedChange={setShowLicensed} />Show Licensed badge</label>
              <label className="flex items-center gap-2"><Switch checked={showRating} disabled={!rating} onCheckedChange={setShowRating} />Show client rating{!rating && <span className="text-xs text-muted-foreground">(no reviews yet)</span>}</label>
            </div>
            <p className="text-xs text-muted-foreground">Only turn on the Licensed badge when you have checked this therapist's registration. The rating comes from real client reviews.</p>

            <div className="grid grid-cols-2 gap-3">
              <div><Label>Client first name (optional)</Label><Input value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="e.g. Grace" /></div>
              <div>
                <Label>Client WhatsApp number</Label>
                <div className="flex gap-2">
                  <select className="h-10 rounded-md border border-input bg-background px-2 text-xs" value={code} onChange={(e) => setCode(e.target.value)}>
                    {CODES.map((c) => <option key={c.label} value={c.code}>{c.label}</option>)}
                  </select>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0772 123 456" />
                </div>
              </div>
            </div>

            <div>
              <Label>Message (you can edit it)</Label>
              <Textarea rows={9} value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button onClick={shareCard} disabled={busy} className="gap-2">{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}Share card (phone)</Button>
              <Button variant="outline" onClick={download} disabled={busy} className="gap-2"><Download className="w-4 h-4" />Download card</Button>
              <Button variant="outline" onClick={copyImage} disabled={busy} className="gap-2"><Copy className="w-4 h-4" />Copy card</Button>
              <Button variant="outline" onClick={copyMessage} className="gap-2"><Copy className="w-4 h-4" />Copy message</Button>
              <Button asChild variant="secondary" className="gap-2">
                <a href={waUrl} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4" />{waNumber ? "Open chat with message" : "Open WhatsApp with message"}</a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              On a phone, Share card sends the picture and message straight to WhatsApp. On a computer, press Open chat with message, then Copy card and paste it into the chat (Ctrl+V), or attach the downloaded picture.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
