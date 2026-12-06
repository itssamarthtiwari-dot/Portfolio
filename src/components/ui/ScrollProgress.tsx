import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60]">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left rounded-r-full bg-[linear-gradient(90deg,#0B3B8C_0%,#2563EB_42%,#38BDF8_72%,#16B8A6_100%)] shadow-[0_0_12px_rgba(37,99,235,0.55)]"
      />
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 top-0 h-[6px] w-full origin-left rounded-r-full bg-[linear-gradient(90deg,rgba(37,99,235,0.45),rgba(56,189,248,0.35),rgba(22,184,166,0.45))] opacity-70 blur-[6px]"
      />
    </div>
  );
}
