'use client';

import { memberships, testimonials } from '@/data/site-content';
import { AnimateOnScroll } from '@/components/motion/MotionComponents';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function HealthcareTestimonials() {
  return (
    <section className="bg-[#061018] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fadeInUp">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">What It&apos;s Like Working With Upsilon</p>
          </div>
        </AnimateOnScroll>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <AnimateOnScroll key={t.author} animation="fadeInUp" delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="flex h-full flex-col rounded-2xl border border-slate-700/50 bg-slate-900/40 p-8"
              >
                <Quote className="h-8 w-8 text-teal-500/60" aria-hidden />
                <p className="mt-4 flex-1 text-slate-300 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 border-t border-slate-700/50 pt-6">
                  <p className="font-semibold text-white">— {t.author}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </motion.div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll animation="fadeInUp" delay={0.2}>
          <div className="mt-20 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Memberships</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {memberships.map((org) => (
                <span
                  key={org}
                  className="rounded-lg border border-slate-700/60 bg-slate-900/50 px-5 py-3 text-sm font-semibold text-slate-400"
                >
                  {org}
                </span>
              ))}
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
