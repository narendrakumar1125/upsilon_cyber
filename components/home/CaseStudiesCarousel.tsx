'use client';

import { caseStudies } from '@/data/site-content';
import { AnimateOnScroll } from '@/components/motion/MotionComponents';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

export default function CaseStudiesCarousel() {
  const [active, setActive] = useState(0);
  const study = caseStudies[active];

  const next = () => setActive((i) => (i + 1) % caseStudies.length);
  const prev = () => setActive((i) => (i - 1 + caseStudies.length) % caseStudies.length);

  return (
    <section id="case-studies" className="bg-[#0a1520] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll animation="fadeInUp">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">Case Studies</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold text-white sm:text-4xl">
            Healthcare organizations building resilience with Upsilon
          </h2>
        </AnimateOnScroll>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-700/50"
            >
              <Image src={study.image} alt={study.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1520] via-[#0a1520]/40 to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{study.title}</h3>
                <p className="mt-4 text-slate-400 leading-relaxed">{study.excerpt}</p>
                <button type="button" className="mt-6 text-sm font-bold text-teal-400 hover:text-teal-300">
                  Read More →
                </button>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 text-slate-300 transition hover:border-teal-500 hover:text-teal-300"
                aria-label="Previous case study"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-600 text-slate-300 transition hover:border-teal-500 hover:text-teal-300"
                aria-label="Next case study"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="ml-2 flex gap-1.5">
                {caseStudies.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActive(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === active ? 'w-8 bg-teal-400' : 'w-1.5 bg-slate-600 hover:bg-slate-500'
                    }`}
                    aria-label={`Go to case study ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
