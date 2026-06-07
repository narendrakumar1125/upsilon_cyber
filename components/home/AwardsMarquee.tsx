'use client';

import { awards } from '@/data/site-content';
import { Award } from 'lucide-react';

export default function AwardsMarquee() {
  const items = [...awards, ...awards];

  return (
    <section className="border-y border-slate-800/80 bg-[#0a1520] py-10">
      <div className="mx-auto mb-6 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">Awarded for Excellence</p>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0a1520] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0a1520] to-transparent" />
        <div className="flex animate-marquee gap-6 whitespace-nowrap">
          {items.map((award, i) => (
            <div
              key={`${award}-${i}`}
              className="flex shrink-0 items-center gap-3 rounded-xl border border-slate-700/60 bg-slate-900/60 px-6 py-4"
            >
              <Award className="h-5 w-5 shrink-0 text-amber-400" aria-hidden />
              <span className="text-sm font-semibold text-slate-200">{award}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
