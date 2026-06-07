'use client';

import { socMetrics, threatAlerts } from '@/data/enterprise-content';
import Section, { SectionHeader } from '@/components/enterprise/ui/Section';
import TrustCertifications from '@/components/enterprise/ui/TrustCertifications';
import ScrollReveal from '@/components/enterprise/ui/ScrollReveal';
import { motion } from 'framer-motion';
import { Activity, BellRing, CheckCircle2, Radio, ShieldAlert } from 'lucide-react';

const severityStyles: Record<string, string> = {
  critical: 'border-red-200 bg-red-50 text-red-800',
  high: 'border-amber-200 bg-amber-50 text-amber-900',
  medium: 'border-brand-border bg-brand-light text-brand-primary',
  low: 'border-slate-200 bg-slate-50 text-slate-700',
};

const responseFlow = [
  'Telemetry intake',
  'Signal enrichment',
  'Analyst validation',
  'Escalation & containment',
];

export default function SOCSection() {
  return (
    <Section id="soc" background="soc" className="!overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(82,10,90,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(82,10,90,0.08)_1px,transparent_1px)] bg-[size:52px_52px] opacity-40" aria-hidden />
      <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <ScrollReveal>
          <SectionHeader
            align="left"
            light
            eyebrow="Security Operations Center"
            title="24/7 SOC monitoring with enterprise-grade response"
            description="Our SOC model combines telemetry, analyst validation, and structured escalation so security leaders get clear visibility without operational noise."
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {socMetrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                className="rounded-lg border border-brand-border bg-white p-5 shadow-lg shadow-brand-primary/10"
              >
                <p className="font-display text-3xl font-bold text-slate-950">
                  {m.value}
                  <span className="text-base text-brand-primary">{m.suffix}</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">{m.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8">
            <TrustCertifications variant="compact" />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <div className="rounded-lg border border-brand-border bg-white p-5 shadow-2xl shadow-brand-primary/10">
            <div className="flex items-center justify-between border-b border-brand-border pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">SOC Command Center</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-950">Live response workflow</h3>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-light text-brand-primary ring-1 ring-brand-border">
                <ShieldAlert className="h-5 w-5" aria-hidden />
              </div>
            </div>

            <div className="mt-5 grid gap-3">
              {responseFlow.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center gap-3 rounded-lg border border-brand-border bg-[#fbf9fc] p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-sm font-bold text-white">
                    {index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-950">{step}</p>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-light">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-link"
                        initial={{ width: '20%' }}
                        whileInView={{ width: `${55 + index * 12}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 + index * 0.08 }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Radio className="h-4 w-4 text-emerald-600" aria-hidden />
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-600">Live threat feed</p>
              </div>
              <div className="space-y-2">
                {threatAlerts.slice(0, 3).map((a, i) => (
                  <motion.div
                    key={a.title}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.08 }}
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${severityStyles[a.severity]}`}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      {i === 0 ? <BellRing className="h-3.5 w-3.5" aria-hidden /> : <Activity className="h-3.5 w-3.5" aria-hidden />}
                      {a.title}
                    </span>
                    <span>{a.region} · {a.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="mt-16 rounded-lg border border-brand-border bg-white p-6 shadow-xl shadow-brand-primary/10">
        <div className="mb-6 flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-brand-primary" aria-hidden />
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-slate-600">Enterprise compliance & certifications</p>
        </div>
        <TrustCertifications variant="grid" />
      </div>
    </Section>
  );
}
