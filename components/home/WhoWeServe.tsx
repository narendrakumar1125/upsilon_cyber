'use client';

import { whoWeServe } from '@/data/site-content';
import { AnimateOnScroll } from '@/components/motion/MotionComponents';
import { Building2, Cpu, HeartHandshake, ShieldCheck } from 'lucide-react';

const icons = [Building2, Cpu, HeartHandshake, ShieldCheck];

export default function WhoWeServe() {
  return (
    <section id="who-we-serve" className="border-y border-slate-800/60 bg-[#0a1520] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fadeInUp">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">Who We Serve</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Trusted across the healthcare ecosystem
            </h2>
          </div>
        </AnimateOnScroll>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whoWeServe.map((item, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            return (
              <AnimateOnScroll key={item.title} animation="fadeInUp" delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-slate-700/50 bg-slate-900/40 p-6 transition hover:border-teal-500/40 hover:bg-slate-900/70">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300 transition group-hover:scale-105 group-hover:bg-teal-500/25">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
