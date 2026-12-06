import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import GeoCountryBanner from "@/components/GeoCountryBanner";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SolutionsSection from "@/components/home/SolutionsSection";
import TrustStatsBar from "@/components/TrustStatsBar";
import HowItWorksSimple from "@/components/home/HowItWorksSimple";
import ConcernsSection from "@/components/ConcernsSection";
import TherapistShowcase from "@/components/TherapistShowcase";
import WhyInnerSpark from "@/components/home/WhyInnerSpark";
import BuiltForAfrica from "@/components/home/BuiltForAfrica";
import ImpactCounter from "@/components/home/ImpactCounter";
import TestimonialsSection from "@/components/TestimonialsSection";
import HowItWorks from "@/components/HowItWorks";
import WhisperTeaser from "@/components/home/WhisperTeaser";
import SDGAlignment from "@/components/home/SDGAlignment";
import Partners from "@/components/Partners";
import EventsSection from "@/components/EventsSection";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { useSectionVisibility } from "@/hooks/useSectionVisibility";
import { marketWellbeingPath } from "@/lib/marketPresentation";
import type { MarketLanding } from "@/data/marketLandings";

interface HomepageLayoutProps {
  market?: MarketLanding;
  localContent?: ReactNode;
  banner?: ReactNode;
}

/** The single visual section order used by the homepage and every market page. */
export default function HomepageLayout({ market, localContent, banner }: HomepageLayoutProps) {
  const v = {
    hero: useSectionVisibility("hero_section"),
    how1: useSectionVisibility("how_it_works_simple"),
    concerns: useSectionVisibility("concerns_section"),
    why: useSectionVisibility("why_innerspark"),
    africa: useSectionVisibility("built_for_africa"),
    who5: useSectionVisibility("who5_banner"),
    therapists: useSectionVisibility("therapist_showcase"),
    testimonials: useSectionVisibility("testimonials"),
    how2: useSectionVisibility("how_it_works_detailed"),
    whisper: useSectionVisibility("whisper_teaser"),
    sdg: useSectionVisibility("sdg_alignment"),
    partners: useSectionVisibility("partners"),
    events: useSectionVisibility("events_section"),
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <GeoCountryBanner />
      <Header />
      <main>
        {v.hero && <HeroSection market={market} />}
        <SolutionsSection market={market} />
        <TrustStatsBar />
        {banner}
        {v.how1 && <HowItWorksSimple market={market} />}
        {v.concerns && <ConcernsSection />}
        {v.therapists && <TherapistShowcase market={market} />}
        {v.why && <WhyInnerSpark market={market} />}
        {v.africa && <BuiltForAfrica market={market} />}
        {v.who5 && (
          <section className="py-8 bg-secondary/50 border-y border-border">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-bold text-foreground mb-1">How's Your Wellbeing? Take the WHO-5 Check</h2>
                  <p className="text-sm text-muted-foreground">A quick 5-question wellbeing check based on the WHO Well-Being Index. Takes under 1 minute.</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Source:{" "}
                    <a href="https://www.psykiatri-regionh.dk/who-5/Pages/default.aspx" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-foreground">
                      WHO-5 Well-Being Index, WHO Regional Office for Europe
                    </a>
                  </p>
                </div>
                <Link to={marketWellbeingPath(market)}>
                  <Button className="rounded-full px-6">Check Now — Free</Button>
                </Link>
              </div>
            </div>
          </section>
        )}
        <ImpactCounter />
        {v.testimonials && <TestimonialsSection market={market} />}
        {v.how2 && <HowItWorks />}
        {v.whisper && <WhisperTeaser />}
        {v.sdg && <SDGAlignment />}
        {v.partners && <Partners />}
        {v.events && <EventsSection />}
        {localContent}
      </main>
      <Footer />
      <CookieConsent />
      <StickyMobileCTA market={market} />
    </div>
  );
}
