import { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet";
import ExpandedSeoSchema from "@/components/seo/ExpandedSeoSchema";
import { useSearchParams } from "react-router-dom";
import { X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { getReferralCookie } from "@/lib/referralCookie";
import HomepageLayout from "@/components/home/HomepageLayout";
import MarketLocalContent from "@/components/MarketLocalContent";
import { MARKET_LANDINGS } from "@/data/marketLandings";

const BASE_KES = 2600;

type ReferralBannerData = {
  referrer_name: string;
  custom_message: string | null;
  discount_amount_kes: number;
};

/** Kenya uses the shared homepage layout, keeping its visit tracking, referral banner and SEO head. */
export default function Kenya() {
  const m = MARKET_LANDINGS.kenya;
  const [referral, setReferral] = useState<ReferralBannerData | null>(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [searchParams] = useSearchParams();
  const visitTracked = useRef(false);

  useEffect(() => {
    if (visitTracked.current) return;
    visitTracked.current = true;

    const ua = navigator.userAgent;
    const device = /Mobi|Android/i.test(ua) ? "mobile" : /Tablet|iPad/i.test(ua) ? "tablet" : "desktop";
    const ref = document.referrer || "";
    const sourceParam = searchParams.get("source") || searchParams.get("utm_source");
    let source = "direct";
    if (sourceParam) source = sourceParam;
    else if (!ref) source = "direct";
    else if (/facebook|twitter|instagram|linkedin|tiktok/i.test(ref)) source = "social";
    else if (/innersparkafrica\.com/i.test(ref)) source = "internal";
    else if (/google\.|bing\.|yahoo\./i.test(ref)) source = "search";
    else if (/wa\.me|whatsapp/i.test(ref)) source = "whatsapp";
    else source = "referral";

    supabase.from("kenya_page_visits").insert({
      session_id: `kv_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
      source,
      device_type: device,
      user_agent: ua,
      referrer: ref || null,
      path: typeof window !== "undefined" ? window.location.pathname : "/kenya",
    } as any).then(() => {});
  }, [searchParams]);

  // Load referral banner from cookie
  useEffect(() => {
    const slug = getReferralCookie();
    if (!slug) return;
    (async () => {
      const { data } = await supabase.rpc("get_referral_link_by_slug", { _slug: slug });
      if (data && (data as any).is_active) setReferral(data as ReferralBannerData);
    })();
  }, []);


  const discount = referral?.discount_amount_kes || 0;
  const referredPrice = Math.max(BASE_KES - discount, 0);

  const seoKeywords = [
    "book online therapy Kenya",
    "licensed therapist Kenya",
    "online therapist Nairobi",
    "therapy cost Kenya",
    "online counselling Kenya M-Pesa",
    "book therapist Nairobi",
    "video therapy Kenya",
    "therapy for professionals Kenya",
    "couples counselling Nairobi online",
    "confidential therapy Kenya",
    "online psychologist Mombasa",
    "therapy Kisumu",
    "burnout therapy Nairobi",
    "African therapists online",
    "InnerSpark Africa Kenya",
  ].join(", ");

  const banner = referral && !bannerDismissed ? (
    <div className="px-5 py-2.5 flex items-center justify-between gap-3" style={{ background: "#E1F5EE", borderLeft: "4px solid #2E7D5E" }}>
      <p className="text-[13px]" style={{ color: "#085041" }}>
        {referral.custom_message
          ? referral.custom_message
          : <>
              Welcome! <strong>{referral.referrer_name}</strong> shared InnerSpark with you. 💙
              {discount > 0 ? <> Your first session is <strong>KES {referredPrice.toLocaleString()}</strong> (KES {discount.toLocaleString()} off).</> : null}
            </>}
      </p>
      <button onClick={() => setBannerDismissed(true)} aria-label="Dismiss" className="text-[#085041]">
        <X className="w-4 h-4" />
      </button>
    </div>
  ) : null;

  return (
    <>
      <Helmet>
        <title>Book Online Therapy Kenya | Therapist Nairobi from KES 2,600</title>
        <meta name="description" content="Where can I find an online therapist in Kenya? Book licensed care from KES 2,600 via M-Pesa. Nairobi, Mombasa, Kisumu. Video or chat. WhatsApp +256 792 085 773." />
        <meta name="keywords" content={seoKeywords} />
        <link rel="canonical" href="https://www.innersparkafrica.com/kenya" />
        <meta property="og:title" content="Book Online Therapy Kenya | Therapist Nairobi from KES 2,600" />
        <meta property="og:description" content="Licensed African therapists for Kenyan professionals. From about KES 2,600. Pay via M-Pesa. Book in about two minutes." />
        <meta property="og:url" content="https://www.innersparkafrica.com/kenya" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalBusiness",
          name: "InnerSpark Africa — Kenya",
          url: "https://www.innersparkafrica.com/kenya",
          priceRange: "KES 2,600 - KES 9,600",
          telephone: "+256792085773",
          medicalSpecialty: ["Psychotherapy", "Counseling", "MentalHealth"],
          image: "https://www.innersparkafrica.com/og-image.jpg",
          areaServed: [
            { "@type": "Country", name: "Kenya" },
            { "@type": "City", name: "Nairobi" },
            { "@type": "City", name: "Mombasa" },
            { "@type": "City", name: "Kisumu" },
            { "@type": "City", name: "Nakuru" },
            { "@type": "City", name: "Eldoret" },
          ],
          address: { "@type": "PostalAddress", addressCountry: "KE" },
          availableLanguage: ["English", "Swahili"],
          paymentAccepted: ["M-Pesa", "Mobile Money"],
          currenciesAccepted: "KES",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Online Therapy Services in Kenya",
            itemListElement: [
              { "@type": "Offer", name: "Single online therapy session", price: "2600", priceCurrency: "KES", availability: "https://schema.org/InStock", url: "https://www.innersparkafrica.com/kenya" },
              { "@type": "Offer", name: "Monthly therapy package (4 sessions)", price: "9600", priceCurrency: "KES", availability: "https://schema.org/InStock", url: "https://www.innersparkafrica.com/kenya" },
              { "@type": "Offer", name: "Free WHO-5 wellbeing check", price: "0", priceCurrency: "KES", availability: "https://schema.org/InStock", url: "https://www.innersparkafrica.com/check/kenya" },
            ],
          },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.innersparkafrica.com/" },
            { "@type": "ListItem", position: 2, name: "Kenya", item: "https://www.innersparkafrica.com/kenya" },
          ],
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "How much does therapy cost in Kenya?", acceptedAnswer: { "@type": "Answer", text: "On InnerSpark, individual online therapy sessions in Kenya start from KES 2,600. A monthly package of 4 sessions is KES 9,600 — less than most Nairobi in-clinic consultations. Pay via M-Pesa." } },
            { "@type": "Question", name: "Where can I find an online therapist in Kenya?", acceptedAnswer: { "@type": "Answer", text: "Book with InnerSpark Africa. Licensed African therapists by video, voice or chat from Nairobi, Mombasa, Kisumu, Nakuru and beyond. Booking takes about two minutes." } },
            { "@type": "Question", name: "How do I find a therapist in Nairobi?", acceptedAnswer: { "@type": "Answer", text: "Book a licensed therapist online with InnerSpark — no clinic visit. Choose video or chat, pay with M-Pesa, join on WhatsApp from anywhere in Nairobi." } },
            { "@type": "Question", name: "Can I pay for therapy with M-Pesa?", acceptedAnswer: { "@type": "Answer", text: "Yes. Dial *840# → Send Money Abroad → Uganda → 0740 616 404 → Innerspark Recovery Ltd → enter the KES amount. M-Pesa converts automatically and your session is confirmed by WhatsApp." } },
            { "@type": "Question", name: "Can ChatGPT be my therapist?", acceptedAnswer: { "@type": "Answer", text: "ChatGPT can share general information, but it is not a licensed therapist and cannot replace confidential clinical care. If you are ready for real support, book a licensed African therapist with InnerSpark from about KES 2,600." } },
            { "@type": "Question", name: "How do I find a therapist in Kenya?", acceptedAnswer: { "@type": "Answer", text: "Take our free WHO-5 wellbeing check, then we recommend a licensed African therapist matched to what you're working through. You can also browse our therapist directory and book directly. The whole booking takes about 2 minutes." } },
            { "@type": "Question", name: "Is online therapy effective in Kenya?", acceptedAnswer: { "@type": "Answer", text: "Yes. WHO and APA research shows online therapy is as effective as in-person sessions for anxiety, depression, burnout and relationship issues. InnerSpark sessions happen via WhatsApp video, voice or chat — whichever feels safest for you." } },
            { "@type": "Question", name: "Is therapy private in Kenya — will my employer find out?", acceptedAnswer: { "@type": "Answer", text: "Yes, completely private. Sessions are one-to-one with your therapist, never shared with employers, family or insurers. You can pay with personal M-Pesa and use the InnerSpark app without anyone in your circle knowing." } },
            { "@type": "Question", name: "Do you offer therapy via WhatsApp in Kenya?", acceptedAnswer: { "@type": "Answer", text: "Yes. Most of our Kenyan clients use WhatsApp video, voice or chat for sessions — the same app you use every day, with no new downloads. Bandwidth-friendly for Nairobi, Mombasa, Kisumu, Nakuru and rural Kenya." } },
            { "@type": "Question", name: "Do you have African therapists who understand Kenyan culture?", acceptedAnswer: { "@type": "Answer", text: "Yes. Our therapists are East African, licensed, and trained to work with the realities of Nairobi professional life, family expectations, religious context and stigma around mental health in Kenya." } },
            { "@type": "Question", name: "Do you offer corporate mental health programmes for Kenyan companies?", acceptedAnswer: { "@type": "Answer", text: "Yes. InnerSpark offers Employee Assistance Programmes (EAP), free WHO-5 team screenings and aggregated wellbeing reports for Kenyan organisations. HR managers can request a proposal from the contact page." } },
          ],
        })}</script>
      </Helmet>

      <ExpandedSeoSchema region="kenya" />
      <HomepageLayout market={m} banner={banner} localContent={<MarketLocalContent market={m} />} />
    </>
  );
}
