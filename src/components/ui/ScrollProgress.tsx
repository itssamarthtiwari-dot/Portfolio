import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.3 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60]">
      <motion.div style={{ scaleX }} className="h-[3px] w-full origin-left rounded-r-full bg-[#164E87] shadow-[0_0_12px_rgba(22,78,135,.4)]" />
      <motion.div style={{ scaleX }} className="absolute inset-x-0 top-0 h-[8px] w-full origin-left rounded-r-full bg-[#75B9F2]/35 opacity-75 blur-[7px]" />
    </div>
  );
}
