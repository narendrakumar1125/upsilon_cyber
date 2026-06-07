'use client';

import { faq } from '@/data/enterprise-content';
import Section, { SectionHeader } from '@/components/enterprise/ui/Section';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section background="light" divider>
      <div className="grid gap-10 lg:grid-cols-[22rem_1fr] lg:items-start">
        <SectionHeader
          align="left"
          light
          eyebrow="FAQ"
          title="Frequently asked questions"
          description="Direct answers about onboarding, hybrid coverage, and compliance alignment."
        />
        <div className="space-y-3">
          {faq.map((item, i) => (
            <motion.div
              key={item.q}
              layout
              className="overflow-hidden rounded-lg border border-violet-200 bg-white shadow-sm shadow-violet-950/5"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-950 transition hover:bg-[#fbf9fc]"
                aria-expanded={open === i}
              >
                <span>{item.q}</span>
                <motion.span animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown className="h-5 w-5 shrink-0 text-brand-primary" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="border-t border-violet-100 px-5 pb-5 pt-3 text-sm leading-7 text-slate-600">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
