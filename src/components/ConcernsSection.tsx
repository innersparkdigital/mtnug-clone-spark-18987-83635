import { Heart, Brain, Frown, AlertTriangle, CloudRain, Wind, Flame, Cigarette } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal, { StaggerContainer, StaggerItem } from "@/components/ScrollReveal";
import { useBookingFlow } from "@/hooks/useBookingFlow";
import PreAssessmentModal from "@/components/PreAssessmentModal";
import BookingFormModal from "@/components/BookingFormModal";
import marriageImg from "@/assets/concerns/concern-marriage.jpg.asset.json";
import lonelyImg from "@/assets/concerns/concern-lonely.jpg.asset.json";
import traumaImg from "@/assets/concerns/concern-trauma.jpg.asset.json";
import overthinkingImg from "@/assets/concerns/concern-overthinking.jpg.asset.json";
import sadnessImg from "@/assets/concerns/concern-sadness.jpg.asset.json";
import anxietyImg from "@/assets/concerns/concern-anxiety.jpg.asset.json";
import stressImg from "@/assets/concerns/concern-stress.jpg.asset.json";
import addictionImg from "@/assets/concerns/concern-addiction.jpg.asset.json";

const concerns = [
  {
    icon: Heart,
    title: "Marriage Issues",
    desc: "Dealing with tensions in your relationship? Feeling disconnected? Don't hesitate to seek help from experts who can help you strengthen your relationship and grow closer.",
    seoName: "Marriage Counselling",
    seoDesc: "Professional marriage counselling and relationship therapy for couples dealing with communication issues, trust problems, and emotional disconnection.",
    image: marriageImg.url,
    alt: "A couple talking through a disagreement at home with a therapist's support",
  },
  {
    icon: CloudRain,
    title: "Feeling Lonely",
    desc: "Experiencing difficulty understanding your emotions? Finding yourself on the brink of tears? Reach out to experts who cultivate an atmosphere of unconditional support.",
    seoName: "Loneliness & Emotional Support",
    seoDesc: "Therapy and emotional support for individuals experiencing loneliness, social isolation, and difficulty connecting with others.",
    image: lonelyImg.url,
    alt: "A man sitting alone on a bench, deep in thought",
  },
  {
    icon: AlertTriangle,
    title: "Trauma",
    desc: "Having trouble pinpointing the root causes of your triggers? Connect with seasoned professionals and begin your journey of self-discovery without delay.",
    seoName: "Trauma Therapy",
    seoDesc: "Evidence-based trauma therapy including PTSD treatment, trauma recovery, and trigger management with licensed professionals.",
    image: traumaImg.url,
    alt: "A woman holding a tissue, working through painful memories",
  },
  {
    icon: Brain,
    title: "Overthinking",
    desc: "Struggling to manage your thoughts? Constantly feeling overwhelmed? Connect with professionals who provide a safe space to help you find peace and clarity.",
    seoName: "Overthinking & Rumination Therapy",
    seoDesc: "Professional help for overthinking, rumination, and intrusive thoughts using cognitive behavioural therapy techniques.",
    image: overthinkingImg.url,
    alt: "A woman lying down with her laptop and papers, mentally overloaded",
  },
  {
    icon: Frown,
    title: "Sadness",
    desc: "Feeling out of touch with your joyful self? Share your thoughts and concerns with experts and experience an instant uplift in your mood.",
    seoName: "Depression & Sadness Counselling",
    seoDesc: "Counselling for persistent sadness, low mood, and depression symptoms with compassionate licensed therapists.",
    image: sadnessImg.url,
    alt: "A woman with tears in her eyes, carrying a heavy mood",
  },
  {
    icon: Wind,
    title: "Anxiety",
    desc: "Are negative thoughts distancing you from reality? Engage in conversations with esteemed experts and witness tangible improvement.",
    seoName: "Anxiety Treatment",
    seoDesc: "Professional anxiety treatment including generalised anxiety disorder, social anxiety, and panic attacks with licensed therapists.",
    image: anxietyImg.url,
    alt: "A woman holding a cushion close, feeling anxious and on edge",
  },
  {
    icon: Flame,
    title: "Stress",
    desc: "Is stress hindering you from fully enjoying life? Reconnect with top industry professionals and reclaim the joys of life today.",
    seoName: "Stress Management Therapy",
    seoDesc: "Stress management therapy and coping strategies for work stress, burnout, and chronic stress with qualified professionals.",
    image: stressImg.url,
    alt: "A woman at a desk covered in paperwork, hand on her forehead, feeling overwhelmed",
  },
  {
    icon: Cigarette,
    title: "Addictions",
    desc: "Drinking, gambling, scrolling or substances taking over? Work with professionals who help you understand the pull, build control, and recover without judgement.",
    seoName: "Addiction Treatment",
    seoDesc: "Professional addiction treatment and recovery support for alcohol, substances, gambling, gaming and internet addiction with licensed therapists.",
    image: addictionImg.url,
    alt: "A man sitting alone at a bar with a drink in front of him, looking down",
  },
];

const concernsJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  "name": "Innerspark Africa",
  "url": "https://www.innersparkafrica.com",
  "medicalSpecialty": concerns.map(c => c.seoName),
  "availableService": concerns.map(c => ({
    "@type": "MedicalTherapy",
    "name": c.seoName,
    "description": c.seoDesc,
    "provider": {
      "@type": "MedicalOrganization",
      "name": "Innerspark Africa",
      "url": "https://www.innersparkafrica.com",
    },
    "availableChannel": {
      "@type": "ServiceChannel",
      "serviceType": "Online Therapy",
      "serviceUrl": "https://www.innersparkafrica.com/book-therapist",
    },
  })),
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What mental health concerns can Innerspark Africa help with?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Innerspark Africa provides professional therapy for marriage issues, loneliness, trauma, overthinking, sadness, anxiety, stress, and addictions. Our licensed therapists offer online sessions via video, voice, and chat.",
      },
    },
    {
      "@type": "Question",
      "name": "How do I get help for anxiety or depression in Uganda?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can book an affordable online therapy session with a licensed therapist at Innerspark Africa. We offer video, voice, and chat therapy for anxiety, depression, stress, and other mental health concerns across Uganda and Africa.",
      },
    },
    {
      "@type": "Question",
      "name": "Can I get marriage counselling or relationship therapy online?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Innerspark Africa offers professional online marriage counselling and relationship therapy. Our licensed therapists help couples with communication issues, trust problems, conflict resolution, and emotional reconnection.",
      },
    },
    {
      "@type": "Question",
      "name": "Is online therapy effective for trauma and PTSD?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Research shows online therapy is as effective as in-person therapy for trauma and PTSD. Innerspark Africa's licensed therapists use evidence-based approaches including CBT and trauma-focused therapy to help clients recover.",
      },
    },
  ],
};

const ConcernsSection = () => {
  const {
    startBooking,
    closeFlow,
    goToForm,
    actionType,
    isAssessmentModalOpen,
    isBookingFormOpen,
  } = useBookingFlow();

  return (
    <>

      <PreAssessmentModal
        isOpen={isAssessmentModalOpen}
        onClose={closeFlow}
        onSkipToForm={goToForm}
        actionType={actionType}
      />
      <BookingFormModal
        isOpen={isBookingFormOpen}
        onClose={closeFlow}
        formType="book"
      />

      <section className="fr-section" aria-label="Mental health concerns we treat">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center"><span className="fr-eyebrow">What we help with</span></div>
            <h2 className="fr-title text-center mb-5">
              Online Therapy For Almost Every Concern
            </h2>
            <p className="fr-lead text-center mb-14 max-w-2xl mx-auto">
              Professional online therapy for anxiety, depression, trauma, stress, addictions, and more — from licensed therapists across Africa.
            </p>
          </ScrollReveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {concerns.map((item) => (
              <StaggerItem key={item.title}>
                <article className="fr-card fr-card--photo">
                  {item.image ? (
                    <div className="fr-photo">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : (
                    <div className="fr-photo fr-photo--empty" aria-hidden="true" />
                  )}
                  <div className="fr-photo-body">
                    <div className="fr-icon">
                      <item.icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                      {item.desc}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <ScrollReveal delay={0.3}>
            <div className="text-center mt-10">
              <Button size="lg" className="rounded-full px-10" onClick={startBooking}>
                Get Help
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
};

export default ConcernsSection;
