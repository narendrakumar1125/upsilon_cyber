'use client';

import { getIcon } from '@/components/enterprise/ui/icon-map';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

type Props = {
  id: string;
  title: string;
  description: string;
  icon: string;
  index: number;
};

export default function ServiceCard({ id, title, description, icon, index }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 300, damping: 24 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 300, damping: 24 });
  const Icon = getIcon(icon);

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative h-full"
    >
      <div className="relative flex h-full flex-col rounded-lg border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/40 transition duration-300 group-hover:-translate-y-1 group-hover:border-brand-primary/40 group-hover:shadow-xl group-hover:shadow-brand-primary/10">
        <motion.div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-brand-border bg-gradient-to-br from-brand-light to-brand-light text-brand-primary"
          whileHover={{ rotate: [0, -6, 6, 0], scale: 1.06 }}
          transition={{ duration: 0.45 }}
        >
          <Icon className="h-6 w-6" aria-hidden />
        </motion.div>
        <h3 className="font-display text-lg font-bold text-slate-900">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
        <Link
          href={`/services/${id}`}
          className="link-underline mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary"
        >
          Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
        </Link>
      </div>
    </motion.div>
  );
}
