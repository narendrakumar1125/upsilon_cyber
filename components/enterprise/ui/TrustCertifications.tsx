'use client';

import { certifications } from '@/data/enterprise-content';
import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';

type Variant = 'badges' | 'marquee' | 'grid' | 'compact';

type Props = {
  variant?: Variant;
  title?: string;
  className?: string;
};

function CertBadge({ name, abbr, index }: { name: string; abbr: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="cert-badge group relative flex min-w-[7.5rem] flex-col items-center gap-2 rounded-lg border border-violet-200 bg-white px-4 py-4 shadow-sm shadow-violet-950/10 transition duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg hover:shadow-violet-950/10"
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-[#f0e5f3] text-brand-primary ring-1 ring-brand-border/80">
        <ShieldCheck className="h-5 w-5" aria-hidden />
      </span>
      <span className="relative text-center text-[11px] font-bold uppercase tracking-wider text-slate-700">{abbr}</span>
      <span className="relative text-center text-[10px] leading-tight text-slate-500">{name}</span>
    </motion.div>
  );
}

export default function TrustCertifications({ variant = 'grid', title, className = '' }: Props) {
  const items = [...certifications, ...certifications];

  if (variant === 'marquee') {
    return (
      <div className={`overflow-hidden border-y border-violet-200/20 bg-[#1a0820] py-4 text-white ${className}`}>
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
          <span className="hidden shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-widest text-violet-100/80 sm:flex">
            <Award className="h-4 w-4 text-cyan-200" aria-hidden />
            Certified & Trusted
          </span>
          <div className="flex-1 overflow-hidden">
            <div className="animate-marquee flex gap-4">
              {items.map((c, i) => (
                <span
                  key={`${c.id}-${i}`}
                  className="shrink-0 rounded-lg border border-violet-200/20 bg-white/10 px-4 py-2 text-xs font-bold text-violet-50"
                >
                  {c.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex flex-wrap justify-center gap-2 ${className}`}>
        {certifications.map((c) => (
          <motion.span
            key={c.id}
            whileHover={{ scale: 1.05 }}
            className="rounded-lg border border-brand-border/80 bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 shadow-sm"
          >
            {c.name}
          </motion.span>
        ))}
      </div>
    );
  }

  return (
    <div className={className}>
      {title && (
        <p className="mb-6 text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">{title}</p>
      )}
      <div
        className={
          variant === 'badges'
            ? 'flex flex-wrap justify-center gap-4'
            : 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6'
        }
      >
        {certifications.map((c, i) => (
          <CertBadge key={c.id} name={c.name} abbr={c.abbr} index={i} />
        ))}
      </div>
    </div>
  );
}
