import { Link } from "react-router-dom";
import { Check, MessageCircle, Video, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MarketLanding } from "@/data/marketLandings";
import { bookingMarketKey, marketCheckoutNote, marketGroupPrice } from "@/lib/marketPresentation";

const SolutionsSection = ({ market }: { market?: MarketLanding }) => {
  const bookingQuery = market ? `?market=${bookingMarketKey(market)}` : "";
  const specialistsPath = `/specialists${bookingQuery}`;
  const cards = [
    {
      icon: MessageCircle,
      name: "Chat session",
      price: market?.chatPrice || "UGX 30,000",
      unit: "per session",
      featured: true,
      intro: "Prefer typing to talking? Message a licensed therapist and reply in your own time.",
      points: [
        "Text based, so no camera or voice is needed",
        "Works on low data and slow networks",
        market ? `Pay with ${market.paymentLabel}` : "Pay with MTN or Airtel Mobile Money",
      ],
      best: "first time clients, and people on a tight budget or limited data.",
      cta: "Start with chat",
      to: specialistsPath,
    },
    {
      icon: Video,
      name: "Video session",
      price: market?.videoPrice || "UGX 75,000",
      unit: "per session",
      featured: false,
      intro: "A live one on one conversation with your therapist, face to face on your screen.",
      points: ["45 to 60 minutes with a licensed therapist", "Choose your therapist by language and specialty", "Evening and weekend slots where available"],
      best: "people who want a full, personal conversation from wherever they feel comfortable.",
      cta: "Book a video session",
      to: specialistsPath,
    },
    {
      icon: Users,
      name: "Support group",
      price: market ? marketGroupPrice(market) : "from UGX 25,000",
      unit: "per week",
      featured: false,
      intro: "A small guided group with people who understand. You can stay anonymous.",
      points: ["Weekly sessions led by a licensed facilitator", "Join from your phone, with no travel", market ? `Ask about payment by ${market.paymentLabel}` : "Pay with Mobile Money, week by week"],
      best: "people who want shared experience and steady support at a lower cost.",
      cta: "Join a group",
      to: "/support-groups",
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our solutions</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Three ways to get support</h2>
          {market && <p className="text-sm text-muted-foreground mt-3">Estimated local pricing for {market.countryLabel}. The final amount and checkout currency are confirmed before payment.</p>}
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div key={c.name} className={`relative flex flex-col rounded-2xl border bg-card p-6 shadow-sm ${c.featured ? "border-primary ring-2 ring-primary/20" : "border-border"}`}>
              {c.featured && <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Good place to start</span>}
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><c.icon className="h-5 w-5" /></span>
                <h3 className="text-xl font-semibold">{c.name}</h3>
              </div>
              <p className="mb-3"><span className="text-2xl font-bold">{c.price}</span> <span className="text-sm text-muted-foreground">{c.unit}</span></p>
              <p className="text-muted-foreground mb-4">{c.intro}</p>
              <ul className="space-y-2 mb-4">
                {c.points.map((p) => <li key={p} className="flex gap-2 text-sm"><Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" />{p}</li>)}
              </ul>
              <p className="text-sm mb-6"><span className="font-semibold">Best for:</span> {c.best}</p>
              <Button asChild className="mt-auto w-full" variant={c.featured ? "default" : "outline"}><Link to={c.to}>{c.cta}</Link></Button>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-8 max-w-3xl mx-auto">
          {market ? marketCheckoutNote(market) : "Voice sessions are also available. Pay by Visa, Mastercard, MTN Mobile Money, Airtel Money or bank transfer."}
        </p>
      </div>
    </section>
  );
};

export default SolutionsSection;
