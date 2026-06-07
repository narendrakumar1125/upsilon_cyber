'use client';

import CyberBackground from '@/components/enterprise/ui/CyberBackground';
import { motion } from 'framer-motion';

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/60 bg-[#030712] pt-28 pb-16 sm:pt-32 sm:pb-20">
      <CyberBackground variant="subtle" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {eyebrow && (
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">{eyebrow}</p>
          )}
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">{title}</h1>
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">{description}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
