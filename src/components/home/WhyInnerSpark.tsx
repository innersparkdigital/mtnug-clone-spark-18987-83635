import { Globe, Languages, Smartphone, ClipboardCheck, Heart } from "lucide-react";
import { FrRise, FrParallaxBlob } from "@/components/fruitful/FrMotion";
import type { MarketLanding } from "@/data/marketLandings";

const WhyInnerSpark = ({ market }: { market?: MarketLanding }) => {
  const reasons = [
    { icon: Globe, title: "Africa-first therapists", desc: "Licensed professionals trained in African contexts and cultural realities." },
    { icon: Languages, title: "Local language sessions", desc: "Talk in Luganda, Swahili, English, French and more — your language, your healing." },
    { icon: Smartphone, title: market ? `Pay from ${market.countryLabel}` : "Mobile Money payments", desc: market ? `Local price estimates in ${market.currency}, with ${market.paymentLabel} options confirmed before payment.` : "Pay easily with MTN MoMo, Airtel Money, card or bank transfer." },
    { icon: ClipboardCheck, title: "WHO-5 screening tools", desc: "Free, validated mental wellbeing checks to guide your next step." },
    { icon: Heart, title: "Culturally grounded care", desc: "Therapy that respects faith, family and community — and welcomes every race and nationality." },
  ];

  return (
    <section className="fr-section">
      <FrParallaxBlob className="w-80 h-80 -right-24 top-10" />
      <div className="container mx-auto px-4 relative">
        <FrRise className="max-w-3xl mb-14">
          <span className="fr-eyebrow">Why InnerSpark</span>
          <h2 className="fr-title mb-5">Built for Africa, by Africans</h2>
          <p className="fr-lead">We're a homegrown platform built around how Africans live, pay and heal — open to clients of every race, culture and nationality, wherever they live.</p>
        </FrRise>
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-6">
          {reasons.map((r, i) => (
            <div key={r.title} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <div className={`fr-card h-full ${i === 0 ? "bg-primary text-primary-foreground border-primary [&_p]:text-primary-foreground/80 [&_h3]:text-primary-foreground [&_.fr-icon]:bg-primary-foreground/15 [&_.fr-icon]:text-primary-foreground" : ""}`}>
                <div className="fr-icon"><r.icon className="w-6 h-6" /></div>
                <h3 className="font-serif font-semibold text-2xl text-foreground mb-2">{r.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyInnerSpark;
