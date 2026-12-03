import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Import specialist images
import { specialistPath } from "@/lib/specialistSlug";
import juliusKizito from "@/assets/specialists/julius-kizito.webp";
import nassuunaMargret from "@/assets/specialists/nassuuna-margret.jpg";
import atwiiinePriscilla from "@/assets/specialists/atwiine-priscilla.jpg";
import estherMurungi from "@/assets/specialists/esther-murungi.webp";
import atibunSimon from "@/assets/specialists/atibuni-simon.jpg";

const therapists = [
  { name: "Esther Murungi", title: "Mood & Anxiety Therapist", image: estherMurungi, id: "2fe81e18-5963-4dd6-bd80-936a0c902d2b", tags: ["Anxiety", "Depression"], quote: "You don't have to understand everything you feel to start feeling better." },
  { name: "Atwiine Priscilla", title: "Trauma Counsellor", image: atwiiinePriscilla, id: "01dd47fd-0fcc-459a-b6c3-bf39f7926da6", tags: ["Trauma", "Burnout"], quote: "Healing after hard events is possible, one steady step at a time." },
  { name: "Julius Kizito", title: "Counsellor", image: juliusKizito, id: "7542d74b-3e3c-4437-a329-7865e6cde942", tags: ["Addiction", "Youth"], quote: "I help people take back control of their lives, without judgement." },
  { name: "Atibuni Simon", title: "Clinical Psychologist", image: atibunSimon, id: "8fcfbd21-6ce1-4344-83da-ce81a1a413b8", tags: ["Couples", "Family"], quote: "Better communication can change a whole relationship." },
  { name: "Nassuuna Margret", title: "Counsellor", image: nassuunaMargret, id: "fde2986e-81fe-4ed8-b56d-df4c8f542011", tags: ["Addiction", "Mood"], quote: "Recovery starts with a safe place to be honest." },
];

const TherapistShowcase = () => (
  <section className="py-20 md:py-28 bg-secondary/40" aria-labelledby="meet-therapists-heading">
    <div className="container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">Meet Our Therapists</p>
        <h2 id="meet-therapists-heading" className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-[1.1] tracking-tight mb-6 whitespace-pre-line font-serif">
          Your guide to{'\n'}mental wellness.
        </h2>
        <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
          Compassionate, qualified mental health professionals ready to support your journey to emotional wellbeing.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">All therapists are licensed and verified. Sessions from 75,000 UGX.</p>
      </div>

      <div className="flex md:grid md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 -mx-4 px-4 md:mx-0 md:px-0">
        {therapists.map((t) => (
          <Link
            key={t.id}
            to={specialistPath(t)}
            className="group relative shrink-0 w-[75%] sm:w-[45%] md:w-auto snap-start aspect-[3/4] rounded-3xl overflow-hidden bg-muted shadow-md hover:shadow-xl transition-shadow"
            aria-label={`Book with ${t.name}`}
          >
            <img src={t.image} alt={t.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/60 via-40% to-transparent to-75%" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-background">
              <p className="font-serif text-lg leading-snug mb-3">&ldquo;{t.quote}&rdquo;</p>
              <p className="font-semibold text-sm">{t.name}</p>
              <p className="text-xs opacity-80 mb-3">{t.title}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {t.tags.map((tag) => (
                  <span key={tag} className="text-[11px] px-2 py-0.5 rounded-full bg-background/20">{tag}</span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium rounded-full bg-primary text-primary-foreground px-4 py-2">
                Book with {t.name.split(" ")[t.name === "Atwiine Priscilla" || t.name === "Atibuni Simon" || t.name === "Nassuuna Margret" ? 1 : 0]} <ArrowRight className="w-4 h-4" />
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
    </div>
  </section>
);

export default TherapistShowcase;
