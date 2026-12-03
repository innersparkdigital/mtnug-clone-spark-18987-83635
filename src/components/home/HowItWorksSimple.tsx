import { ClipboardCheck, UserCheck, Video, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FrRise, FrParallaxBlob } from "@/components/fruitful/FrMotion";

const steps = [
  { icon: ClipboardCheck, title: "Take the free WHO-5 check", desc: "A 1-minute wellbeing screening to understand where you are today." },
  { icon: UserCheck, title: "Get matched to a therapist", desc: "We recommend the right licensed therapist for your needs and language." },
  { icon: Video, title: "Start your session today", desc: "Connect by video, voice or chat — from your phone, anywhere in Africa." },
];

/* Sticky stacking cards, like the reference "How it works" scroll. */
const HowItWorksSimple = () => (
  <section className="fr-section">
    <FrParallaxBlob className="w-72 h-72 -left-20 top-20" />
    <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-20">
      <div className="lg:sticky lg:top-28 self-start">
        <FrRise>
          <span className="fr-eyebrow">How it works</span>
          <h2 className="fr-title mb-6">Three steps to feeling better</h2>
          <p className="fr-lead mb-8 max-w-md">From your first check-in to your first session, everything happens on your phone — in minutes, not weeks.</p>
          <Button asChild size="lg" className="rounded-full px-8 group">
            <Link to="/mind-check">Start the free check <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" /></Link>
          </Button>
        </FrRise>
      </div>
      <div className="space-y-6">
        {steps.map((s, i) => (
          <div key={s.title} className="sticky" style={{ top: `${7 + i * 1.5}rem` }}>
            <div className="fr-card flex-row items-start gap-6 min-h-[200px]">
              <span className="fr-num shrink-0">0{i + 1}</span>
              <div>
                <div className="fr-icon !mb-4"><s.icon className="w-6 h-6" /></div>
                <h3 className="font-serif font-semibold text-2xl text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSimple;
