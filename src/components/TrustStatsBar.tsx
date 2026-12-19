import { Globe, Languages, Clock, Shield, Users, Heart, Star, Award, TrendingUp, CheckCircle, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useSiteSection } from "@/hooks/useSiteSection";

const ICONS: Record<string, LucideIcon> = { Globe, Languages, Clock, Shield, Users, Heart, Star, Award, TrendingUp, CheckCircle };

const FALLBACK = {
  is_visible: true,
  data: {
    items: [
      { icon: "Globe", value: "5+", label: "Countries served" },
      { icon: "Languages", value: "8+", label: "African languages" },
      { icon: "Clock", value: "24/7", label: "Always available" },
      { icon: "Shield", value: "100%", label: "Confidential" },
    ],
  },
};

const TrustStatsBar = () => {
  const { is_visible, data } = useSiteSection("trust_stats_bar", FALLBACK);
  if (!is_visible) return null;
  const items = data.items || [];
  const colsClass = items.length >= 4 ? "md:grid-cols-4" : items.length === 3 ? "md:grid-cols-3" : items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-1";

  return (
    <section aria-label="InnerSpark key figures" className="bg-background text-foreground py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h2 className="mb-10 text-center text-3xl md:text-4xl font-bold tracking-tight text-primary">Our Key Figures</h2>
        <div className={`grid grid-cols-2 ${colsClass} gap-6 md:gap-8`}>
          {items.map((stat, index) => {
            const Icon = ICONS[stat.icon || "Star"] || Star;
            return (
              <motion.div
                key={stat.label + index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center gap-3 justify-center text-center"
              >
                <Icon className="w-7 h-7 text-primary flex-shrink-0" />
                <div>
                  <div className="text-4xl md:text-5xl lg:text-6xl leading-tight font-bold tracking-tight text-primary">{stat.value}</div>
                  <div className="mt-3 text-sm md:text-base text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStatsBar;
