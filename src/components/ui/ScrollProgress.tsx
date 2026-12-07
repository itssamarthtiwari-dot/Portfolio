import { motion, useScroll, useSpring } from 'framer-motion';
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60]">
      <motion.div style={{ scaleX }} className="h-[2px] w-full origin-left rounded-r-full bg-[#E8EEF7] shadow-[0_0_12px_rgba(232,238,247,.55)]" />
      <motion.div style={{ scaleX }} className="absolute inset-x-0 top-0 h-[6px] w-full origin-left rounded-r-full bg-[#E8EEF7]/35 opacity-70 blur-[6px]" />
    </div>
  );
}
