'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-brand-primary via-brand-primary-hover to-brand-link shadow-[0_0_12px_rgba(82,10,90,0.35)]"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
