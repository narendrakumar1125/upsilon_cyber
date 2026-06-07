'use client';

import { resources } from '@/data/enterprise-content';
import PageHero from '@/components/enterprise/layout/PageHero';
import PageShell from '@/components/enterprise/layout/PageShell';
import Section, { GlassCard, SectionHeader } from '@/components/enterprise/ui/Section';
import ScrollReveal from '@/components/enterprise/ui/ScrollReveal';
import Link from 'next/link';

export default function ResourcesPage() {
  return (
    <PageShell className="bg-[#f6f1f7]">
      <PageHero
        eyebrow="Resources"
        title="Research, advisories, and compliance guides"
        description="Stay ahead of adversaries with intelligence from the Upsilon security research team."
      />
      <Section withGrid background="gradient">
        <SectionHeader
          title="Latest resources"
          description="Longer, practical summaries for security teams evaluating risk, readiness, and response priorities."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {resources.map((r, i) => (
            <ScrollReveal key={r.title} delay={i * 0.06}>
              <GlassCard className="h-full">
                <span className="rounded-full bg-[#f0e5f3] px-3 py-1 text-xs font-bold uppercase text-[#520a5a]">
                  {r.type}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-slate-950">{r.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{r.excerpt}</p>
                <Link href={r.href} className="mt-5 inline-block text-sm font-semibold text-[#520a5a] hover:text-[#6b2d75]">
                  Read
                </Link>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
