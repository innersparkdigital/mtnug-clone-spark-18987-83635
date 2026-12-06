import { Star, Quote, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import type { MarketLanding } from "@/data/marketLandings";

const testimonials = [
  { name: "Sarah M.", location: "Kampala, Uganda", text: "Innerspark changed my life. I was struggling with anxiety for years, and my therapist helped me find peace again. The sessions are affordable and so convenient.", rating: 5 },
  { name: "David K.", location: "Nairobi, Kenya", text: "I was skeptical about online therapy, but the professionalism and care I received was beyond my expectations. Highly recommend to anyone in Africa seeking support.", rating: 5 },
  { name: "Grace N.", location: "Entebbe, Uganda", text: "Being able to talk to someone confidentially from home made all the difference. The booking process was simple and my therapist truly understood me.", rating: 5 },
];

function illustrativeStories(market: MarketLanding) {
  const firstCity = market.cities[0]?.city || market.countryLabel;
  const secondCity = market.cities[1]?.city || market.countryLabel;
  const concern = market.concerns[0]?.toLowerCase() || "stress and emotional wellbeing";
  return [
    {
      name: "A private first step",
      location: `Illustrative scenario · ${firstCity}`,
      text: `A person seeking support for ${concern} compares therapist profiles, sees an estimated price in ${market.currency}, and chooses a private online session without travelling to a clinic.`,
    },
    {
      name: "Support that fits the working week",
      location: `Illustrative scenario · ${secondCity}`,
      text: `A working adult selects an evening appointment, joins from a quiet room and uses the format that feels most comfortable: video, voice or written chat.`,
    },
    {
      name: "Starting at a manageable cost",
      location: `Illustrative scenario · ${market.countryLabel}`,
      text: `Someone who is not ready for video begins with chat at an estimated ${market.chatPrice}, asks questions on WhatsApp and considers a video session when they feel ready.`,
    },
  ];
}

const TestimonialsSection = ({ market }: { market?: MarketLanding }) => {
  const stories = market ? illustrativeStories(market) : testimonials;

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">{market ? "Illustrative stories" : "What Our Clients Say"}</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground font-serif">
              {market ? "What reaching out can look like." : "Real stories, real healing."}
            </h2>
            {market && (
              <p className="mt-4 text-sm text-muted-foreground">
                These generated examples show possible booking journeys. They are not statements from real clients and are not presented as verified testimonials.
              </p>
            )}
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {stories.map((story, index) => (
            <motion.article
              key={story.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-muted/50 border border-border rounded-2xl p-6 relative flex flex-col"
            >
              {market ? <BookOpen className="w-8 h-8 text-primary/40 mb-3" /> : <Quote className="w-8 h-8 text-primary/20 mb-3" />}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{market ? story.text : `"${story.text}"`}</p>
              {"rating" in story && (
                <div className="flex items-center gap-1 mb-2" aria-label={`${story.rating} out of 5 stars`}>
                  {[...Array(story.rating)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}
                </div>
              )}
              <div>
                <p className="font-semibold text-foreground text-sm">{story.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{story.location}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
