'use client';

import CyberBackground from '@/components/enterprise/ui/CyberBackground';
import SectionDivider from '@/components/enterprise/ui/SectionDivider';
import { motion, useInView } from 'framer-motion';
import { ReactNode, useRef } from 'react';

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  background?: 'base' | 'elevated' | 'gradient' | 'light' | 'soc' | 'navy';
  withGrid?: boolean;
  containerClassName?: string;
  divider?: boolean;
};

const bgMap = {
  base: 'bg-[#f6f1f7] text-brand-text',
  elevated: 'bg-gradient-to-b from-[#1a0820] via-[#24122d] to-[#f6f1f7] text-white',
  gradient: 'bg-gradient-to-b from-[#efe5f2] via-[#f8f7fa] to-[#f5f0f6] text-brand-text',
  light: 'section-light',
  soc: 'bg-gradient-to-br from-[#f5edf7] via-[#ffffff] to-[#ece3f0] text-brand-text',
  navy: 'bg-gradient-to-b from-brand-dark via-[#21102a] to-[#2d2535] text-white',
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  light = true,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  light?: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 max-w-3xl ${alignClass}`}
    >
      {eyebrow && (
        <p className={`mb-3 text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-brand-primary' : 'text-brand-link'}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight ${
          light ? 'text-slate-900' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-slate-600' : 'text-slate-300'}`}>{description}</p>
      )}
    </motion.div>
  );
}

export default function Section({
  id,
  children,
  className = '',
  background = 'base',
  withGrid = false,
  containerClassName = '',
  divider = false,
}: SectionProps) {
  const isLight = background !== 'navy' && background !== 'elevated';

  return (
    <>
      {divider && <SectionDivider />}
      <section id={id} className={`relative overflow-hidden py-20 sm:py-24 lg:py-28 ${bgMap[background]} ${className}`}>
        {withGrid && <CyberBackground variant={isLight ? 'light' : 'subtle'} />}
        <div className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}>{children}</div>
      </section>
    </>
  );
}

export function GlassCard({
  children,
  className = '',
  hover = true,
  light = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  light?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-6 ${
        light
          ? 'border border-brand-border/80 bg-white/95 shadow-lg shadow-brand-primary/10'
          : 'border border-white/10 bg-white/[0.05] shadow-xl shadow-slate-950/15'
      } ${
        hover
          ? 'transition duration-300 hover:border-brand-border/60 hover:shadow-xl hover:shadow-brand-primary/10/50'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
