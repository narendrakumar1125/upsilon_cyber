'use client';

import PremiumButton from '@/components/enterprise/ui/PremiumButton';
import Section from '@/components/enterprise/ui/Section';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const trustItems = ['SOC 2 Type II', 'ISO 27001', 'PCI DSS', 'NIST CSF', 'CISSP', 'GIAC'];

export default function CTABanner() {
  return (
    <Section background="base" className="!py-16" divider>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-lg border border-violet-200/25 bg-gradient-to-r from-[#1a0820] via-[#24122d] to-[#520a5a] px-6 py-12 text-white shadow-2xl shadow-brand-primary/20 sm:px-10 lg:px-12"
      >
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:44px_44px] opacity-25" />
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent"
          animate={{ x: ['-20%', '20%', '-20%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-center">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-cyan-100">Start with a security assessment</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Strengthen your security posture without adding operational drag
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-violet-50">
              Partner with Upsilon Cyber Defense for managed SOC, MDR, incident response, and compliance support built around measurable outcomes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PremiumButton href="/contact?type=consultation" className="!bg-brand-primary !text-white !shadow-xl !shadow-black/20 hover:!bg-brand-primary-hover">
                Schedule Consultation
              </PremiumButton>
              <PremiumButton href="/contact?type=sales" variant="outline" className="!border-white/60 !bg-transparent !text-white hover:!bg-white/10">
                Contact Sales
              </PremiumButton>
            </div>
          </div>

          <div className="rounded-lg border border-white/20 bg-white p-5 text-slate-950 shadow-xl shadow-black/20">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Compliance ready</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {trustItems.map((item, index) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.04 }}
                  className="flex items-center gap-2 rounded-lg border border-brand-border bg-[#fbf9fc] px-3 py-2 text-[10px] font-bold uppercase text-slate-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden />
                  {item}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
