import { useSiteSection } from "@/hooks/useSiteSection";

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
    <section aria-label="InnerSpark key figures" className="bg-background text-foreground py-16 md:py-24">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Our Key Figures</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            At InnerSpark, we're committed to making mental health support more accessible.
            These key figures reflect our reach and our commitment to confidential care.
          </p>
        </div>
        <div className={`grid grid-cols-2 ${colsClass} gap-x-6 gap-y-10 md:gap-8`}>
          {items.map((stat, index) => {
            return (
              <div
                key={stat.label + index}
                className="text-center"
              >
                <div className="text-5xl font-bold leading-none tracking-tight text-primary md:text-6xl lg:text-7xl">{stat.value}</div>
                <div className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TrustStatsBar;
