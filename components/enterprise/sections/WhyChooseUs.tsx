'use client';

import { whyChoose } from '@/data/enterprise-content';
import Section, { GlassCard, SectionHeader } from '@/components/enterprise/ui/Section';
import { getIcon } from '@/components/enterprise/ui/icon-map';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  return (
    <Section background="base" withGrid divider>
      <SectionHeader
        eyebrow="Why Upsilon"
        title="Why enterprises choose Upsilon Cyber Defense"
        description="A premium MSSP partner built for scale, speed, and measurable security outcomes."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {whyChoose.map((item, i) => {
          const Icon = getIcon(item.icon);
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -6 }}
            >
              <GlassCard className="h-full">
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.08 }}
                  className="mb-4 inline-flex rounded-xl border border-brand-border bg-gradient-to-br from-brand-light to-brand-light p-3 text-brand-primary"
                >
                  <Icon className="h-7 w-7" aria-hidden />
                </motion.div>
                <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
