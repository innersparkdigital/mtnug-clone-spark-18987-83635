import { Smartphone, MessageCircle, Wifi, Languages, Users } from "lucide-react";
import { FrRise } from "@/components/fruitful/FrMotion";
import type { MarketLanding } from "@/data/marketLandings";

const BuiltForAfrica = ({ market }: { market?: MarketLanding }) => {
  const features = [
    { icon: Smartphone, title: market ? "Local price estimates" : "Mobile Money", desc: market ? `See chat and video prices in ${market.currency}; pay with ${market.paymentLabel}.` : "Pay seamlessly with MTN MoMo & Airtel Money." },
    { icon: MessageCircle, title: "WhatsApp booking", desc: "Book or get help over WhatsApp." },
    { icon: Wifi, title: "Low-bandwidth ready", desc: "Optimised app that works on slow, mobile networks." },
    { icon: Languages, title: "Multilingual therapists", desc: "Sessions in Luganda, Swahili, English, French and more." },
    { icon: Users, title: "Culturally trained pros", desc: "Therapists who understand African families & faith." },
  ];

  return (
    <section className="fr-section-alt">
      <div className="container mx-auto px-4">
        <FrRise className="max-w-3xl mx-auto text-center mb-14">
          <span className="fr-eyebrow">Built for Africa</span>
          <h2 className="fr-title mb-5">{market ? "African care, designed for real life" : "Designed around how Africans actually live"}</h2>
          <p className="fr-lead">{market ? `From clear ${market.currency} estimates to WhatsApp, InnerSpark combines African cultural understanding with online access for every background.` : "From Mobile Money to WhatsApp, every detail is built for the realities of Uganda, Kenya, Tanzania and beyond."}</p>
        </FrRise>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {features.map((f, i) => (
            <div key={f.title} className={i === 4 ? "col-span-2 md:col-span-1" : ""}>
              <div className="fr-card items-center text-center !p-6 h-full">
                <div className="fr-icon !rounded-full"><f.icon className="w-6 h-6" /></div>
                <h3 className="font-semibold text-foreground mb-1">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-snug">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BuiltForAfrica;
