import { Helmet } from "react-helmet";
import type { MarketLanding } from "@/data/marketLandings";
import HomepageLayout from "@/components/home/HomepageLayout";
import MarketLocalContent from "@/components/MarketLocalContent";

/** Country and audience pages reuse the full homepage structure, localized by market. */
export default function MarketLandingPage({ market: m }: { market: MarketLanding }) {
  const url = `https://www.innersparkafrica.com/${m.slug}`;
  return (
    <>
      <Helmet>
        <title>{m.title}</title>
        <meta name="description" content={m.description} />
        <meta
          name="keywords"
          content={m.keywords || `therapy in ${m.countryLabel}, online therapy ${m.countryLabel}, book therapist ${m.countryLabel}, counselling ${m.countryLabel}, licensed African therapist, mental health support ${m.countryLabel}, ${m.cities.map((c) => c.kw).join(", ")}`}
        />
        <link rel="canonical" href={m.canonicalUrl || `${url}/`} />
        <meta property="og:title" content={m.title} />
        <meta property="og:description" content={m.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.innersparkafrica.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={m.title} />
        <meta name="twitter:description" content={m.description} />
        <meta name="geo.region" content={m.code} />
        <meta name="geo.placename" content={m.countryLabel} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          name: `InnerSpark Africa — ${m.countryLabel}`,
          url,
          priceRange: `${m.chatPrice} - ${m.monthlyPrice}`,
          telephone: "+256792085773",
          medicalSpecialty: ["Psychotherapy", "Counseling", "MentalHealth"],
          areaServed: [
            { "@type": "Country", name: m.countryLabel },
            ...m.schemaCities.map((name) => ({ "@type": "City", name })),
          ],
          paymentAccepted: m.paymentAccepted,
          currenciesAccepted: m.currency,
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: m.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        })}</script>
      </Helmet>
      <HomepageLayout market={m} localContent={<MarketLocalContent market={m} />} />
    </>
  );
}
