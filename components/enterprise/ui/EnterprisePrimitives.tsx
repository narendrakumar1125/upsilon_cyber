'use client';

import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ReactNode, useEffect, useRef, useState } from 'react';

export function EnterprisePage({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <main className={`min-h-screen bg-[#f6f1f7] text-slate-950 ${className}`}>{children}</main>;
}

export function EnterpriseSection({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative overflow-hidden py-16 sm:py-20 lg:py-24 ${className}`}>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function SharpGrid({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(216,205,217,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(216,205,217,0.16)_1px,transparent_1px)] bg-[size:56px_56px]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(82,10,90,0.16),transparent_34%,rgba(30,128,249,0.12)_72%,transparent)]" />
    </div>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = 'center',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
}) {
  const centered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className={`mb-12 max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">{description}</p>}
    </motion.div>
  );
}

export function EnterpriseCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className={`rounded-lg border border-brand-border bg-white shadow-xl shadow-brand-primary/10 transition duration-300 hover:-translate-y-1 hover:border-brand-primary/40 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-light"
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-brand-border bg-white px-5 py-3 text-sm font-bold text-brand-primary transition hover:border-brand-primary/50 hover:bg-brand-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-light"
    >
      {children}
    </Link>
  );
}

export function CounterMetric({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);
  const isDecimal = value % 1 !== 0;

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1200;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(isDecimal ? Number((value * eased).toFixed(1)) : Math.floor(value * eased));
      if (progress < 1) requestAnimationFrame(tick);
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
