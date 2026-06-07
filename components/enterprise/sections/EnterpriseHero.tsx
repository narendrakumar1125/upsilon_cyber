'use client';

import { hero, heroTypingLines } from '@/data/enterprise-content';
import PremiumButton from '@/components/enterprise/ui/PremiumButton';
import TrustCertifications from '@/components/enterprise/ui/TrustCertifications';
import CyberBackground from '@/components/enterprise/ui/CyberBackground';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import SOCDashboardMock from './SOCDashboardMock';

export default function EnterpriseHero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [display, setDisplay] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = heroTypingLines[lineIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (display.length < full.length) setDisplay(full.slice(0, display.length + 1));
          else {
            setTimeout(() => setDeleting(true), 2200);
          }
        } else {
          if (display.length > 0) setDisplay(display.slice(0, -1));
          else {
            setDeleting(false);
            setLineIndex((i) => (i + 1) % heroTypingLines.length);
          }
        }
      },
      deleting ? 28 : 42
    );
    return () => clearTimeout(timeout);
  }, [display, deleting, lineIndex]);

  return (
    <section className="relative min-h-[100vh] overflow-hidden bg-gradient-to-b from-brand-body via-brand-light/80 to-brand-body pt-24 lg:pt-28">
      <CyberBackground variant="light" />
      <div className="hero-mesh-light pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:min-h-[calc(100vh-6rem)] lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-primary shadow-sm"
          >
            <Shield className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
            {hero.eyebrow}
          </motion.div>

          <h1 className="mt-8 min-h-[2.6em] font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-brand-text-dark via-brand-primary to-brand-primary-hover bg-clip-text text-transparent">
              {display}
            </span>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="ml-1 inline-block h-[0.9em] w-0.5 align-middle bg-brand-primary"
              aria-hidden
            />
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">{hero.description}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PremiumButton href="/contact?type=assessment">{hero.ctaPrimary} →</PremiumButton>
            <PremiumButton href="/contact" variant="outline">
              {hero.ctaSecondary}
            </PremiumButton>
          </div>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {hero.trustIndicators.map((item) => (
              <motion.div
                key={item}
                variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                className="flex items-center gap-2 rounded-lg border border-brand-border bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-brand-primary" aria-hidden />
                {item}
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 hidden sm:block">
            <TrustCertifications variant="compact" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <SOCDashboardMock variant="hero" />
        </motion.div>
      </div>
    </section>
  );
}
