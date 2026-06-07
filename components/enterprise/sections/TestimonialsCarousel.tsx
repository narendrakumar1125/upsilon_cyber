'use client';

import { testimonials } from '@/data/enterprise-content';
import Section, { SectionHeader } from '@/components/enterprise/ui/Section';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useState } from 'react';

export default function TestimonialsCarousel() {
  const [idx, setIdx] = useState(0);
  const t = testimonials[idx];

  return (
    <Section background="gradient">
      <SectionHeader
        eyebrow="Testimonials"
        title="Trusted by security leaders"
        description="Clear outcomes from teams that need reliable detection, response, and compliance visibility."
      />
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_18rem]">
        <div className="relative rounded-lg border border-violet-200 bg-white p-6 shadow-xl shadow-violet-950/10 sm:p-10">
          <Quote className="h-10 w-10 text-[#520a5a]" aria-hidden />
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <p className="mt-6 text-xl leading-9 text-slate-700">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-8 border-t border-violet-100 pt-5">
                <p className="font-semibold text-slate-950">{t.author}</p>
                <p className="text-sm text-slate-500">{t.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="rounded-lg border border-violet-200 bg-[#1a0820] p-5 text-white shadow-xl shadow-violet-950/10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Client signal</p>
          <div className="mt-5 space-y-2">
            {testimonials.map((item, i) => (
              <button
                key={item.author}
                type="button"
                onClick={() => setIdx(i)}
                className={`w-full rounded-lg border px-4 py-3 text-left transition ${
                  i === idx
                    ? 'border-violet-100/50 bg-white/10 text-white'
                    : 'border-white/10 bg-white/[0.04] text-violet-50/70 hover:border-violet-100/30 hover:text-white'
                }`}
              >
                <span className="block text-sm font-semibold">{item.author}</span>
                <span className="block text-xs">{item.role}</span>
              </button>
            ))}
          </div>
          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/15"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-8 bg-cyan-200' : 'w-1.5 bg-white/30'}`}
                  aria-label={`Show testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % testimonials.length)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white hover:bg-white/15"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
