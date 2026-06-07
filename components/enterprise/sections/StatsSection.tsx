'use client';

import { stats } from '@/data/enterprise-content';
import Section from '@/components/enterprise/ui/Section';
import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  const isDecimal = value % 1 !== 0;

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(isDecimal ? parseFloat((value * eased).toFixed(1)) : Math.floor(value * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value, isDecimal]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <Section background="navy" withGrid>
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Measured impact</p>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Security operations with visible outcomes</h2>
        <p className="mt-4 text-lg leading-8 text-violet-50/75">
          Metrics that matter to technical teams and executives: coverage, response, uptime, and scale.
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-lg border border-white/10 bg-white/[0.06] p-6 text-center shadow-lg shadow-black/10"
          >
            <p className="font-display text-4xl font-bold text-white sm:text-5xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm leading-6 text-violet-50/70">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
