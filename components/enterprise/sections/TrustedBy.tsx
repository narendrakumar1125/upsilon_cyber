'use client';

import { trustedLogos } from '@/data/enterprise-content';

export default function TrustedBy() {
  const items = [...trustedLogos, ...trustedLogos];

  return (
    <section className="border-b border-violet-200/70 bg-[#f6f1f7] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-2 text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
            Trusted by enterprise security teams worldwide
          </p>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            Security programs use Upsilon to align monitoring, response, compliance, and executive reporting.
          </p>
        </div>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f6f1f7] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f6f1f7] to-transparent" />
        <div className="flex animate-marquee gap-4 whitespace-nowrap">
          {items.map((logo, i) => (
            <div
              key={`${logo}-${i}`}
              className="flex shrink-0 items-center rounded-lg border border-violet-200/80 bg-white px-7 py-4 text-sm font-bold text-slate-700 shadow-sm shadow-violet-950/5 transition hover:border-brand-primary/40 hover:text-brand-primary"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
