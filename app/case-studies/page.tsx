'use client';

import { caseStudies } from '@/data/enterprise-content';
import PageHero from '@/components/enterprise/layout/PageHero';
import PageShell from '@/components/enterprise/layout/PageShell';
import Section, { GlassCard } from '@/components/enterprise/ui/Section';
import ScrollReveal from '@/components/enterprise/ui/ScrollReveal';
import Link from 'next/link';

export default function CaseStudiesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Case Studies"
        title="Proven outcomes for enterprise security teams"
        description="How organizations reduce risk, accelerate response, and mature their security programs with Upsilon."
      />
      <Section withGrid>
        <div className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 0.08}>
              <GlassCard className="flex h-full flex-col">
                <span className="text-xs font-bold uppercase text-violet-400">{c.industry}</span>
                <h2 className="mt-2 font-display text-lg font-bold text-white">{c.title}</h2>
                <p className="mt-3 flex-1 text-sm text-slate-400">{c.result}</p>
                <Link href="/contact" className="mt-4 text-sm font-semibold text-cyan-400">Request full case study →</Link>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
