import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { getSpecialistImage } from "@/lib/specialistImages";

// Import specialist images
import { specialistPath } from "@/lib/specialistSlug";
import type { MarketLanding } from "@/data/marketLandings";
import juliusKizito from "@/assets/specialists/julius-kizito.webp";
import nassuunaMargret from "@/assets/specialists/nassuuna-margret.jpg";
import atwiiinePriscilla from "@/assets/specialists/atwiine-priscilla.jpg";
import estherMurungi from "@/assets/specialists/esther-murungi.webp";
import atibunSimon from "@/assets/specialists/atibuni-simon.jpg";

type Card = { id: string; name: string; title: string; image: string; tags: string[]; quote?: string };

const therapists: Card[] = [
  { name: "Esther Murungi", title: "Mood & Anxiety Therapist", image: estherMurungi, id: "2fe81e18-5963-4dd6-bd80-936a0c902d2b", tags: ["Anxiety", "Depression"], quote: "You don't have to understand everything you feel to start feeling better." },
  { name: "Atwiine Priscilla", title: "Trauma Counsellor", image: atwiiinePriscilla, id: "01dd47fd-0fcc-459a-b6c3-bf39f7926da6", tags: ["Trauma", "Burnout"], quote: "Healing after hard events is possible, one steady step at a time." },
  { name: "Julius Kizito", title: "Counsellor", image: juliusKizito, id: "7542d74b-3e3c-4437-a329-7865e6cde942", tags: ["Addiction", "Youth"], quote: "I help people take back control of their lives, without judgement." },
  { name: "Atibuni Simon", title: "Clinical Psychologist", image: atibunSimon, id: "8fcfbd21-6ce1-4344-83da-ce81a1a413b8", tags: ["Couples", "Family"], quote: "Better communication can change a whole relationship." },
  { name: "Nassuuna Margret", title: "Counsellor", image: nassuunaMargret, id: "fde2986e-81fe-4ed8-b56d-df4c8f542011", tags: ["Addiction", "Mood"], quote: "Recovery starts with a safe place to be honest." },
];

// Draft booking quotes per therapist, written from each profile's specialties (pending therapist approval).
const QUOTES: Record<string, string> = {
  "Mubiru Rashid": "Relapse isn't failure. Let's build a recovery plan that lasts.",
  "Winnie Anzazi Jira": "What happened to you is not your fault. You deserve to feel safe again.",
  "Leonard Ogugu": "Burnt out at work? Let's protect your peace without losing your career.",
  "Leah Wanjiru Muiruri": "You are worth more than you believe. Let's grow your confidence together.",
  "Boingotlo Moremi": "Lost trust or constant arguments? Let's rebuild how you talk and connect.",
  "Florence Winfred Nakaweesa": "I help children and teens cope with school, friends and big feelings.",
  "Nabulya Immaculate": "Breaking free from substances is possible, with the right support beside you.",
  "Enock Nyaanga Omwanza": "Every day sober counts. Let's plan your recovery step by step.",
  "Abio Mary Evelyn": "A caring space for children, families and anyone living with HIV.",
  "Kekiconco Jannet": "Change the thoughts that keep you stuck, and feel lighter again.",
  "Nampiima Barbara Mugambe": "Anxiety and past pain don't have to control your days anymore.",
  "Mirembe Norah": "Before or after 'I do', I help couples truly hear each other.",
  "Phionah Nakakawa": "Worry and low mood are treatable. Let's take the first step together.",
};

const firstName = (name: string) =>
  ["Atwiine Priscilla", "Atibuni Simon", "Nassuuna Margret"].includes(name) ? name.split(" ")[1] : name.split(" ")[0];

const TherapistShowcase = ({ market }: { market?: MarketLanding }) => {
  const [cards, setCards] = useState<Card[]>(therapists);

  useEffect(() => {
    supabase
      .from("specialists")
      .select("id,name,type,specialties,image_url")
      .eq("is_active", true)
      .order("created_at", { ascending: true })
      .then(({ data }) => {
        if (!data?.length) return;
        const curated = new Map(therapists.map((t) => [t.id, t]));
        const rest: Card[] = data
          .filter((d) => !curated.has(d.id) && getSpecialistImage(d.name, d.image_url))
          .map((d) => ({
            id: d.id,
            name: d.name,
            title: d.type ? d.type.charAt(0).toUpperCase() + d.type.slice(1) : "Therapist",
            image: getSpecialistImage(d.name, d.image_url) as string,
            quote: QUOTES[d.name.replace(/\s+/g, " ").trim()],
            tags: (d.specialties ?? []).slice(0, 2).map((x: string) => x.split(/[,(&]/)[0].trim()),
          }));
        setCards([...therapists.filter((t) => data.some((d) => d.id === t.id)), ...rest]);
      });
  }, []);

  const loop = [...cards, ...cards];

  return (
  <section className="py-20 md:py-28 bg-secondary/40 overflow-hidden" aria-labelledby="meet-therapists-heading">
    <style>{`@keyframes ts-marquee{from{transform:translateX(-50%)}to{transform:translateX(0)}}
      .ts-track{animation:ts-marquee ${cards.length * 6}s linear infinite}
      .ts-track:hover{animation-play-state:paused}
      @media (prefers-reduced-motion:reduce){.ts-track{animation:none}}`}</style>
    <div className="container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">Meet Our Therapists</p>
        <h2 id="meet-therapists-heading" className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-[1.1] tracking-tight mb-6 whitespace-pre-line font-serif">
          Your guide to{'\n'}mental wellness.
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          Compassionate, qualified mental health professionals ready to support your journey to emotional wellbeing.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">All therapists are licensed and verified. Sessions from {market?.videoPrice || "75,000 UGX"}.</p>
      </div>
    </div>

    <div className="ts-track flex w-max gap-5">
      {loop.map((t, i) => (
        <Link
          key={`${t.id}-${i}`}
          to={specialistPath(t)}
          aria-hidden={i >= cards.length || undefined}
          tabIndex={i >= cards.length ? -1 : undefined}
          className="group w-64 shrink-0 rounded-3xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-lg transition-shadow flex flex-col"
        >
          <div className="aspect-[4/5] bg-muted overflow-hidden">
            <img src={t.image} alt={t.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
          </div>
          <div className="p-5 flex flex-col flex-1">
            {t.quote && <p className="font-serif text-base leading-snug text-foreground mb-3">&ldquo;{t.quote}&rdquo;</p>}
            <p className="font-semibold text-sm text-foreground">{t.name}</p>
            <p className="text-xs text-muted-foreground mb-3">{t.title}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {t.tags.map((tag) => (
                <span key={tag} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{tag}</span>
              ))}
            </div>
            <span className="mt-auto inline-flex self-start items-center gap-1 text-sm font-medium rounded-full bg-primary text-primary-foreground px-4 py-2">
              Book with {firstName(t.name)} <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>
      ))}
    </div>

    <div className="text-center mt-10">
      <Link to="/find-therapist">
        <Button size="lg" className="rounded-full px-10 py-6 text-base font-medium">Meet all therapists</Button>
      </Link>
    </div>
  </section>
  );
};

export default TherapistShowcase;
