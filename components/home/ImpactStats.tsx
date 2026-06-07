'use client';

import { impactStats } from '@/data/site-content';
import { AnimateOnScroll } from '@/components/motion/MotionComponents';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

function AnimatedStat({ value, suffix, label }: { value: string; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const numeric = parseFloat(value.replace(/,/g, ''));
    if (Number.isNaN(numeric)) {
      setDisplay(value);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numeric * eased;
      setDisplay(value.includes('.') ? current.toFixed(1) : Math.floor(current).toString());
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="font-display text-4xl font-bold text-white sm:text-5xl">
        <span>{display}</span>
        <span className="text-teal-400">{suffix}</span>
      </div>
      <p className="mt-2 text-sm text-slate-400">{label}</p>
    </motion.div>
  );
}

export default function ImpactStats() {
  return (
    <section className="relative overflow-hidden bg-[#061018] py-24">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580451-9d1f1a0c4b3e?auto=format&fit=crop&w=1920&q=20')] bg-cover bg-center opacity-[0.06]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fadeInUp">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">Upsilon by the Numbers</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Our Impact</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              When healthcare organizations choose Upsilon Cyber Defence, they see results.
            </p>
          </div>
        </AnimateOnScroll>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {impactStats.map((stat) => (
            <AnimatedStat key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-teal-500 px-8 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-teal-400"
          >
            Talk To An Expert
          </Link>
        </div>
      </div>
    </section>
  );
}
