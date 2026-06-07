'use client';

export default function SectionDivider() {
  return (
    <div className="relative h-px w-full overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent" />
      <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
}
