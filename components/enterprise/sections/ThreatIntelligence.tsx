'use client';

import { threatAlerts } from '@/data/enterprise-content';
import Section, { SectionHeader, GlassCard } from '@/components/enterprise/ui/Section';
import ScrollReveal from '@/components/enterprise/ui/ScrollReveal';
import { motion } from 'framer-motion';
import { Globe2, Radio } from 'lucide-react';

const severityColor: Record<string, string> = {
  critical: 'border-red-200 bg-red-50 text-red-800',
  high: 'border-amber-200 bg-amber-50 text-amber-900',
  medium: 'border-brand-border bg-brand-light text-brand-primary',
  low: 'border-slate-200 bg-slate-50 text-slate-700',
};

export default function ThreatIntelligence() {
  return (
    <Section id="threat-intel" background="base" withGrid>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <ScrollReveal>
          <SectionHeader
            align="left"
            eyebrow="Threat Intelligence"
            title="Real-time visibility across your global attack surface"
            description="Correlate telemetry, threat feeds, and analyst context in a unified intelligence layer—built for enterprise SOC teams."
          />
          <div className="space-y-3">
            {threatAlerts.map((alert, i) => (
              <motion.div
                key={alert.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 ${severityColor[alert.severity]}`}
              >
                <div>
                  <p className="text-sm font-medium">{alert.title}</p>
                  <p className="text-xs opacity-70">{alert.region}</p>
                </div>
                <span className="text-xs">{alert.time}</span>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.12}>
          <GlassCard hover={false} className="relative min-h-[320px] overflow-hidden p-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.12),transparent_60%)]" />
            <div className="relative flex h-full min-h-[320px] flex-col items-center justify-center p-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                className="absolute h-48 w-48 rounded-full border border-dashed border-cyan-500/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                className="absolute h-64 w-64 rounded-full border border-violet-500/15"
              />
              <Globe2 className="relative z-10 h-20 w-20 text-brand-primary" aria-hidden />
              <p className="relative z-10 mt-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Radio className="h-4 w-4 animate-pulse text-emerald-500" aria-hidden />
                Global threat feed active
              </p>
              <div className="relative z-10 mt-6 grid w-full grid-cols-3 gap-2 text-center">
                {['NA', 'EMEA', 'APAC'].map((r) => (
                  <div key={r} className="rounded-lg border border-brand-border bg-brand-light py-2 text-xs font-bold text-slate-600">
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </Section>
  );
}
