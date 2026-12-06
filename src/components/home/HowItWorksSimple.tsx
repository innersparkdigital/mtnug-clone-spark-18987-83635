import { ClipboardCheck, UserCheck, Video, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { FrRise, FrParallaxBlob } from "@/components/fruitful/FrMotion";
import type { MarketLanding } from "@/data/marketLandings";
import { marketWellbeingPath } from "@/lib/marketPresentation";

const HowItWorksSimple = ({ market }: { market?: MarketLanding }) => {
  const steps = [
    { icon: ClipboardCheck, title: "Pick your therapist", desc: "Browse by language and specialty, or take the free 1-minute check and we will suggest a match." },
    { icon: UserCheck, title: "Choose a time and pay", desc: `Evenings and weekends available where offered. Pay with ${market?.paymentLabel || "Mobile Money"}.` },
    { icon: Video, title: "Meet your therapist", desc: "Join from your phone. Our team confirms your booking on WhatsApp." },
  ];

  return (
    <section className="fr-section">
      <FrParallaxBlob className="w-72 h-72 -left-20 top-20" />
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-20">
        <div className="lg:sticky lg:top-28 self-start">
          <FrRise>
            <span className="fr-eyebrow">How it works</span>
            <h2 className="fr-title mb-6">Three steps to feeling better</h2>
            <p className="fr-lead mb-8 max-w-md">Booking takes about 2 minutes. No paperwork, no referral needed.</p>
            <Button asChild size="lg" className="rounded-full px-8 group">
              <Link to={marketWellbeingPath(market)}>Start the free check <ArrowRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-1" /></Link>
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
};

export default HowItWorksSimple;
