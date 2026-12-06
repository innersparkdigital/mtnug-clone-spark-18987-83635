import { Helmet } from "react-helmet";
import HomepageLayout from "@/components/home/HomepageLayout";

const Index = () => {
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalOrganization",
        "@id": "https://www.innersparkafrica.com/#organization",
        name: "InnerSpark Africa",
        url: "https://www.innersparkafrica.com/",
        logo: "https://www.innersparkafrica.com/innerspark-logo.webp",
        description: "Online therapy with licensed African therapists by video, voice or chat.",
        address: { "@type": "PostalAddress", addressLocality: "Kampala", addressCountry: "UG" },
        areaServed: [
          { "@type": "Country", name: "Uganda" },
          { "@type": "Country", name: "Kenya" },
          { "@type": "Country", name: "Tanzania" },
        ],
        currenciesAccepted: "UGX, KES, TZS, USD",
        paymentAccepted: "Mobile Money, Card",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+256792085773",
          contactType: "customer support",
          areaServed: ["UG", "KE", "TZ"],
          availableLanguage: ["English", "Luganda", "Swahili"],
        },
        sameAs: [
          "https://www.facebook.com/innersparkafrica",
          "https://www.instagram.com/innersparkafrica",
          "https://www.linkedin.com/company/innerspark-africa",
          "https://x.com/innersparkafrica",
          "https://www.youtube.com/@innersparkafrica",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.innersparkafrica.com/#website",
        url: "https://www.innersparkafrica.com/",
        name: "InnerSpark Africa",
        publisher: { "@id": "https://www.innersparkafrica.com/#organization" },
        inLanguage: "en",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.innersparkafrica.com/#webpage",
        url: "https://www.innersparkafrica.com/",
        name: "Book Licensed Online Therapy Uganda | Video UGX 75,000 | InnerSpark",
        isPartOf: { "@id": "https://www.innersparkafrica.com/#website" },
        about: { "@id": "https://www.innersparkafrica.com/#organization" },
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>Online Therapy in Uganda from UGX 30,000 | InnerSpark Africa</title>
        <meta name="description" content="Talk to a licensed Ugandan therapist by video, voice or chat from UGX 30,000. Pay with MTN or Airtel Money. Private, and booked in about 2 minutes." />
        <meta property="og:title" content="Online Therapy in Uganda from UGX 30,000 | InnerSpark Africa" />
        <meta property="og:description" content="Licensed African therapists for people ready to pay for real care. Video UGX 75,000 · Chat UGX 30,000. Book in about two minutes." />
        <meta name="keywords" content="book therapist Uganda, online therapy Uganda, licensed therapist Kampala, therapy cost Uganda, video therapy UGX 75000, chat therapy UGX 30000, online counselling Uganda, therapy for professionals Uganda, burnout therapy Uganda, couples counselling Uganda, teenage counselling Uganda, book online therapy Kenya, online therapist Nairobi, therapy M-Pesa Kenya, online therapy Tanzania, confidential therapy Africa" />
        <link rel="canonical" href="https://www.innersparkafrica.com/" />
        <script type="application/ld+json">{JSON.stringify(homeSchema)}</script>
      </Helmet>
      <HomepageLayout />
    </>
  );
};

export default Index;
