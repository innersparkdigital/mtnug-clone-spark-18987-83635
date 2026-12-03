import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Rise-in used by the Fruitful-style sections; once only, project easing. */
export const FrRise = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.05, margin: "100px" }}
    transition={{ duration: 0.35, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

/** Decorative parallax blob that drifts as the section scrolls. */
export const FrParallaxBlob = ({ className, range = 120 }: { className: string; range?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y: MotionValue<number> = useTransform(scrollYProgress, [0, 1], [range, -range]);
  return <motion.div ref={ref} aria-hidden style={{ y }} className={`fr-blob ${className}`} />;
};
