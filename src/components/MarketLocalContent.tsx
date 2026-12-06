import { Link } from "react-router-dom";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MarketLanding } from "@/data/marketLandings";
import { bookingMarketKey } from "@/lib/marketPresentation";

export default function MarketLocalContent({ market: m }: { market: MarketLanding }) {
  const bookPath = `/book-therapist?market=${bookingMarketKey(m)}`;
  const waHref = `https://wa.me/256792085773?text=${encodeURIComponent(m.whatsappPrefill)}`;

  return (
    <>
      <section className="py-16 bg-secondary/40">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <p className="fr-eyebrow">Support in {m.countryLabel}</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">{m.problemHeadline}</h2>
          <p className="text-xs text-muted-foreground mt-3">{m.problemSource}</p>
          <div className="text-left sm:text-center text-muted-foreground leading-8 mt-7 space-y-4">
            <p>{m.problemBody[0]}</p>
            <p>{m.problemBody[1]}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {m.concerns.map((concern) => (
              <span key={concern} className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-foreground">{concern}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-background" aria-labelledby="everyone-welcome">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 id="everyone-welcome" className="text-3xl font-serif font-bold text-foreground">Everyone is welcome to book.</h2>
          <p className="text-muted-foreground mt-4 leading-8">
            You do not need to be African or part of the diaspora. We welcome clients of every race, including white clients, and every nationality, culture, faith and background. Choose a therapist based on the support, language and approach that feel right for you.
          </p>
        </div>
      </section>

      {!!m.extraSections?.length && (
        <section className="py-16 bg-secondary/40">
          <div className="container mx-auto px-4 max-w-6xl grid md:grid-cols-2 gap-6">
            {m.extraSections.map((section) => (
              <article key={section.heading} className="rounded-3xl border border-border bg-card p-6 md:p-8">
                <h2 className="text-2xl font-serif font-semibold text-foreground">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm text-muted-foreground mt-4 leading-7">{paragraph}</p>)}
                {section.bullets && (
                  <ul className="text-sm mt-4 space-y-2 text-muted-foreground">
                    {section.bullets.map((bullet) => <li key={bullet} className="flex gap-2"><span className="text-primary">✓</span>{bullet}</li>)}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {m.cities.length > 0 && (
        <section id="cities" className="py-16 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="fr-eyebrow">Wherever you are</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-3">Online therapy across {m.countryLabel}</h2>
              <p className="text-muted-foreground mt-4">Meet from a private space with video, voice or chat — no clinic journey required.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {m.cities.map((city) => (
                <article key={city.id} className="rounded-3xl border border-border bg-card p-6 flex flex-col">
                  <MapPin className="w-5 h-5 text-primary mb-4" />
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{city.kw}</p>
                  <h3 className="font-serif font-semibold text-xl text-foreground mt-2">Therapy in {city.city}</h3>
                  <p className="text-sm text-muted-foreground mt-3 leading-7 flex-1">{city.body}</p>
                  <Link to={`${bookPath}&city=${city.id}`} className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-5">
                    Book from {city.city} <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-secondary/40">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-8">Useful reading before you book</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {m.related.map((item) => (
              <Link key={`${item.to}-${item.label}`} to={item.to} className="rounded-2xl border border-border bg-card p-5 hover:shadow-md transition-shadow">
                <span className="text-xs font-semibold text-primary">{item.tag}</span>
                <h3 className="font-semibold text-foreground mt-2">{item.label}</h3>
                <p className="text-sm text-muted-foreground mt-2">{item.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-8">Questions from {m.countryLabel}</h2>
          <div className="space-y-4">
            {m.faqs.map((faq) => (
              <details key={faq.q} className="group rounded-2xl border border-border bg-card p-5 open:shadow-sm">
                <summary className="cursor-pointer font-semibold text-foreground list-none flex items-center justify-between gap-4">
                  {faq.q}<span className="text-primary group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-sm text-muted-foreground mt-3 leading-7">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-serif font-bold">Ready to talk to someone?</h2>
          <p className="mt-4 text-background/80">Choose your therapist and preferred session format. We confirm the details privately on WhatsApp.</p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <Button asChild size="lg" className="rounded-full bg-background text-foreground hover:bg-background/90">
              <Link to={bookPath}>{m.finalCta}</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-background/40 text-background bg-transparent hover:bg-background/10">
              <a href={waHref} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4 mr-2" />Ask on WhatsApp</a>
            </Button>
          </div>
          <p className="text-xs text-background/60 mt-5">Video {m.videoPrice} · Chat {m.chatPrice} · {m.paymentLabel}</p>
        </div>
      </section>
    </>
  );
}
