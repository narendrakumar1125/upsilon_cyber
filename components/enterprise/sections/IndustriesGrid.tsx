'use client';

import { industries } from '@/data/enterprise-content';
import Section, { SectionHeader, GlassCard } from '@/components/enterprise/ui/Section';
import ScrollReveal from '@/components/enterprise/ui/ScrollReveal';
import { getIcon } from '@/components/enterprise/ui/icon-map';
import Link from 'next/link';

export default function IndustriesGrid() {
  return (
    <Section id="industries" background="light" withGrid divider>
      <SectionHeader
        light
        eyebrow="Industries"
        title="Security tailored to your sector"
        description="Deep expertise across regulated and high-growth industries—with playbooks that match your risk profile."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((ind, i) => {
          const Icon = getIcon(ind.icon);
          return (
            <ScrollReveal key={ind.id} delay={i * 0.04}>
              <Link href={`/industries#${ind.id}`}>
                <GlassCard light className="h-full">
                  <Icon className="mb-3 h-7 w-7 text-brand-link" aria-hidden />
                  <h3 className="font-semibold text-slate-900">{ind.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">{ind.description}</p>
                </GlassCard>
              </Link>
            </ScrollReveal>
          );
        })}
      </div>
      <p className="mt-10 text-center">
        <Link href="/industries" className="text-sm font-bold text-brand-link hover:text-brand-primary-hover">
          Explore all industries →
        </Link>
      </p>
    </Section>
  );
}
