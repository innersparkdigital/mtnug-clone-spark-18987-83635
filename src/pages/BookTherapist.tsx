import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Calendar, Check, Clock, MessageSquare, Shield, Star, Users, Video, Globe, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import PreAssessmentModal from "@/components/PreAssessmentModal";
import BookingFormModal from "@/components/BookingFormModal";
import { useBookingFlow } from "@/hooks/useBookingFlow";

const BookTherapist = () => {
  const { 
    startBooking, 
    closeFlow,
    goToForm,
    actionType,
    isAssessmentModalOpen,
    isBookingFormOpen,
  } = useBookingFlow();

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Book a Licensed Therapist Online | Video UGX 75,000",
    "description": "Book a licensed African therapist in about two minutes. Video UGX 75,000 · Chat UGX 30,000. Clear prices in local currencies across East Africa.",
    "url": "https://www.innersparkafrica.com/book-therapist"
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Book Therapy Appointment",
    "description": "Book video or chat therapy with a licensed African therapist. Video UGX 75,000; chat UGX 30,000.",
    "provider": {
      "@type": "MedicalOrganization",
      "name": "Innerspark Africa",
      "url": "https://www.innersparkafrica.com",
      "telephone": "+256792085773",
    },
    "serviceType": "Therapy Appointment Booking",
    "areaServed": [
      { "@type": "Country", "name": "Uganda" },
      { "@type": "Country", "name": "Kenya" },
      { "@type": "Country", "name": "Tanzania" },
      { "@type": "Country", "name": "Nigeria" },
      { "@type": "Country", "name": "Ghana" },
    ],
    "offers": [
      {
        "@type": "Offer",
        "name": "Video therapy session",
        "price": "75000",
        "priceCurrency": "UGX",
        "availability": "https://schema.org/InStock",
        "url": "https://www.innersparkafrica.com/book-therapist",
      },
      {
        "@type": "Offer",
        "name": "Chat therapy session",
        "price": "30000",
        "priceCurrency": "UGX",
        "availability": "https://schema.org/InStock",
        "url": "https://www.innersparkafrica.com/book-therapist",
      },
    ],
  };

  const WHATSAPP_BOOK =
    "https://wa.me/256792085773?text=" +
    encodeURIComponent("Hi InnerSpark, I want to book a paid therapy session. Please help me choose a therapist and time.");
  const PLAY_STORE =
    "https://play.google.com/store/apps/details?id=com.innersparkafrica.app&hl=en";

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How quickly can I book a therapy session?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The booking form takes about two minutes. Session timing depends on therapist availability."
        }
      },
      {
        "@type": "Question",
        "name": "What types of therapists can I book?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We have licensed psychologists, counselors, and psychiatrists specializing in depression, anxiety, trauma, relationships, and more."
        }
      },
      {
        "@type": "Question",
        "name": "Can I use this booking page for an emergency?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. If you are in immediate danger or may harm yourself, use the emergency support page for local crisis contacts rather than waiting for a therapy booking."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Book a Therapist Online Now | Video UGX 75,000 · Chat UGX 30,000</title>
        <meta name="description" content="Ready to pay for therapy? Book a licensed African therapist in about two minutes. Video UGX 75,000 · chat UGX 30,000. Mobile Money. Or WhatsApp +256 792 085 773." />
        <meta name="keywords" content="book licensed therapist Uganda, book online therapy, video therapy UGX 75000, chat therapy UGX 30000, therapy for professionals Uganda, book therapist Kampala, online counselling Kenya M-Pesa, book therapist Nairobi, online therapy Tanzania, licensed African therapist, couples counselling online, teenage counselling Uganda, confidential video therapy Africa" />
        <link rel="canonical" href="https://www.innersparkafrica.com/book-therapist" />
        
        <meta property="og:title" content="Book a Licensed Therapist Online | Video UGX 75,000" />
        <meta property="og:description" content="Book a licensed African therapist in about two minutes. Video therapy UGX 75,000; chat therapy UGX 30,000. Mobile Money or card." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.innersparkafrica.com/book-therapist" />
        <meta property="og:image" content="https://www.innersparkafrica.com/innerspark-logo.webp" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Book a Licensed Therapist | Video UGX 75,000" />
        <meta name="twitter:description" content="Licensed African therapists. Video UGX 75,000 · Chat UGX 30,000. Book in about two minutes." />
        
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [pageSchema, serviceSchema, faqSchema],
        })}</script>
      </Helmet>

      {/* Pre-Assessment Modal */}
      <PreAssessmentModal 
        isOpen={isAssessmentModalOpen} 
        onClose={closeFlow}
        onSkipToForm={goToForm}
        actionType={actionType}
      />

      {/* Booking Form Modal */}
      <BookingFormModal
        isOpen={isBookingFormOpen}
        onClose={closeFlow}
        formType="book"
      />

      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 px-4 py-2 rounded-full mb-6">
              <Calendar className="w-4 h-4" />
              Same-Day Appointments Available
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Book a <span className="text-primary">licensed</span> therapist online
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Built for professionals ready to pay for confidential care. Video therapy UGX 75,000 · Chat UGX 30,000. Kenya from about KES 2,600 · Tanzania TZS 52,000 · Nigeria NGN 27,500. Mobile Money or Visa.
            </p>
            
            <div className="flex gap-4 justify-center flex-wrap mb-8">
              <Button size="lg" className="gap-2 text-lg px-8 py-6" onClick={startBooking}>
                <Calendar className="w-5 h-5" />
                Book Appointment Now
              </Button>
              <Button size="lg" className="gap-2 text-lg px-8 py-6 bg-[#25D366] hover:bg-[#1ebe5b] text-white" asChild>
                <a href={WHATSAPP_BOOK} target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="w-5 h-5" />
                  WhatsApp to book
                </a>
              </Button>
              <Link to="/specialists">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  Browse Therapists
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              Prefer the app?{" "}
              <a href={PLAY_STORE} target="_blank" rel="noopener noreferrer" className="text-primary font-medium underline-offset-2 hover:underline">
                Get InnerSpark on Google Play
              </a>
              {" "}· WhatsApp +256 792 085 773
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Book in 2 Minutes
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary" />
                Licensed Professionals
              </span>
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                Available Worldwide
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Process */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-foreground">
              How to Book Your Therapist
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Choose Therapist", desc: "Browse profiles and select a therapist that matches your needs", icon: Users },
                { step: "2", title: "Pick a Time", desc: "Select a date and time that works for your schedule", icon: Calendar },
                { step: "3", title: "Confirm Booking", desc: "Complete your booking via WhatsApp or online", icon: Check },
                { step: "4", title: "Start Session", desc: "Join your secure video, voice, or chat session", icon: Video }
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold text-primary-foreground">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Book With Us */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-foreground">
              Why Book With Innerspark?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Star,
                  title: "Top-Rated Therapists",
                  desc: "All our therapists are licensed, verified, and highly rated by clients"
                },
                {
                  icon: Clock,
                  title: "Flexible Scheduling",
                  desc: "Book sessions that fit your schedule. Evening and weekend slots available"
                },
                {
                  icon: Shield,
                  title: "Private & Secure",
                  desc: "Your sessions and information are 100% confidential and encrypted"
                },
                {
                  icon: Heart,
                  title: "Clear professional pricing",
                  desc: "Video UGX 75,000 or chat UGX 30,000 — transparent rates for people ready to invest in real care"
                },
                {
                  icon: Globe,
                  title: "Global Access",
                  desc: "Book from anywhere in the world. No geographic restrictions"
                },
                {
                  icon: MessageSquare,
                  title: "Multiple Formats",
                  desc: "Choose video, voice, or chat — whatever feels comfortable for you"
                }
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-center text-foreground">
              Book a Therapist For
            </h2>
            <p className="text-center text-muted-foreground mb-12">
              Our therapists specialize in a wide range of mental health concerns:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                "Depression Therapy",
                "Anxiety Counseling",
                "Trauma & PTSD",
                "Relationship Issues",
                "Stress Management",
                "Grief Counseling",
                "Addiction Support",
                "Family Therapy",
                "Couples Counseling",
                "Career Stress",
                "Self-Esteem",
                "Anger Management"
              ].map((specialty, index) => (
                <div key={index} className="bg-background rounded-lg p-3 text-center border border-border hover:border-primary/50 transition-colors">
                  <span className="text-foreground text-sm font-medium">{specialty}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Urgent CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Book Your Session?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Take the first step today. Book a licensed therapist and start your journey to better mental health.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" onClick={startBooking}>
              Book Now
            </Button>
            <Button size="lg" className="text-lg px-8 py-6 bg-[#25D366] hover:bg-[#1ebe5b] text-white" asChild>
              <a href={WHATSAPP_BOOK} target="_blank" rel="noopener noreferrer">
                WhatsApp +256 792 085 773
              </a>
            </Button>
            <Link to="/specialists">
              <Button size="lg" variant="outline" className="bg-transparent text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                View All Therapists
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center text-foreground">
              Booking FAQs
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: "How quickly can I book a therapy session?",
                  a: "The booking form takes about two minutes. Session timing depends on therapist availability."
                },
                {
                  q: "What types of therapists can I book?",
                  a: "We have licensed psychologists, counselors, and psychiatrists specializing in depression, anxiety, trauma, relationships, and more."
                },
                {
                  q: "Can I use this booking page for an emergency?",
                  a: "No. If you are in immediate danger or may harm yourself, use the emergency support page for local crisis contacts rather than waiting for a therapy booking."
                },
                {
                  q: "How do I reschedule my appointment?",
                  a: "Simply contact us via WhatsApp or message your therapist directly to reschedule. We offer flexible rescheduling options."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-muted/30 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-2 text-foreground">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookTherapist;
