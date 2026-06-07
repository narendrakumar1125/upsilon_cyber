'use client';

import PageHero from '@/components/enterprise/layout/PageHero';
import PageShell from '@/components/enterprise/layout/PageShell';
import Section, { GlassCard } from '@/components/enterprise/ui/Section';
import ScrollReveal from '@/components/enterprise/ui/ScrollReveal';

const posts = [
  { title: '2026 Enterprise Threat Landscape', date: 'Mar 12, 2026', category: 'Research' },
  { title: 'Building a Modern SOC: Lessons from 500+ Deployments', date: 'Feb 28, 2026', category: 'Operations' },
  { title: 'Identity Attacks: Detection Patterns That Work', date: 'Feb 14, 2026', category: 'MDR' },
  { title: 'Cloud Misconfiguration Trends in Q1', date: 'Jan 30, 2026', category: 'Cloud' },
];

export default function BlogPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Blog" title="Security insights & analysis" description="Expert perspectives on threats, operations, and enterprise security strategy." />
      <Section background="elevated">
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 0.06}>
              <GlassCard>
                <span className="text-xs font-bold uppercase text-cyan-400">{p.category}</span>
                <h2 className="mt-2 font-display text-lg font-bold text-white">{p.title}</h2>
                <p className="mt-2 text-sm text-slate-500">{p.date}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
