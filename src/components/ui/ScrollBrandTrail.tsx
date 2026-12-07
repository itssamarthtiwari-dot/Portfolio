import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function ScrollBrandTrail() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0vh', '68vh']);

  return (
    <motion.div aria-hidden="true" style={{ y: reduced ? 0 : y }} className="apex-scroll-brand pointer-events-none fixed right-3 top-[13vh] z-[60] flex h-12 w-12 items-center justify-center md:right-5">
      <svg viewBox="0 0 48 64" className="h-12 w-10 drop-shadow-[0_0_16px_rgba(58,211,198,0.4)]" fill="none">
        <path d="M26 2 7 34h13l-2 28 23-37H27l-1-23Z" fill="url(#brandFlow)" stroke="#A4F4E8" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M25 11 15 31h10l-1 16 11-22H25V11Z" fill="#E8FFFC" fillOpacity=".32" />
        <defs><linearGradient id="brandFlow" x1="8" y1="4" x2="40" y2="59" gradientUnits="userSpaceOnUse"><stop stopColor="#8DBDFF" /><stop offset=".52" stopColor="#3C9BDE" /><stop offset="1" stopColor="#38D7C4" /></linearGradient></defs>
      </svg>
      <span className="absolute inset-0 rounded-full border border-teal-200/20" />
    </motion.div>
  );
}
