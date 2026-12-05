import { useEffect, useState } from "react";
import {
  HERO_VARIANTS, HeroMarket, HeroVariantId, fillTokens, pickHeroVariant,
} from "@/lib/heroVariants";

interface Props {
  market: HeroMarket;
  onVariant?: (id: HeroVariantId) => void;
}

/**
 * Stable H1 label + a personal question chosen from device time/day.
 * Variant 1 renders first (prerender/no-JS); the client swaps once after load.
 * Height is reserved by rendering the longest copy invisibly underneath.
 */
const HeroQuestion = ({ market, onVariant }: Props) => {
  const [id, setId] = useState<HeroVariantId>(1);
  const [typed, setTyped] = useState<string | null>(null); // null = show full
  const [lineVisible, setLineVisible] = useState(true);

  useEffect(() => {
    const picked = pickHeroVariant(new Date());
    setId(picked);
    onVariant?.(picked);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const q = HERO_VARIANTS[picked].question;
    setLineVisible(false);
    let i = 0;
    setTyped("");
    const t = window.setInterval(() => {
      i += 1;
      setTyped(q.slice(0, i));
      if (i >= q.length) {
        window.clearInterval(t);
        setTyped(null);
        setLineVisible(true);
      }
    }, 38);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const v = HERO_VARIANTS[id];
  const question = typed ?? v.question;

  return (
    <div className="mb-5" data-hero-variant={id}>
      <h1 className="text-sm md:text-base font-semibold uppercase tracking-wider text-primary-foreground/80 mb-3">
        {market.h1}
      </h1>
      <div className="grid">
        <p
          className="[grid-area:1/1] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.08] tracking-tight font-display"
          aria-label={v.question}
        >
          <span aria-hidden="true">{question}</span>
          {typed !== null && <span aria-hidden="true" className="inline-block w-[0.08em] h-[0.9em] bg-primary ml-1 align-middle animate-pulse" />}
        </p>
        {/* reserve full height */}
        <p aria-hidden="true" className="[grid-area:1/1] invisible text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight font-display">
          {v.question}
        </p>
      </div>
      <div className={`mt-5 transition-opacity duration-500 ${lineVisible ? "opacity-100" : "opacity-0"}`}>
        <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed max-w-xl">
          {fillTokens(v.line, market)}
        </p>
        {id === 6 && market.helpline && (
          <p className="mt-3 text-base font-semibold text-primary-foreground">{market.helpline}</p>
        )}
      </div>
    </div>
  );
};

export default HeroQuestion;
