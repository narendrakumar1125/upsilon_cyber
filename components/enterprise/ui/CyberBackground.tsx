'use client';

export default function CyberBackground({ variant = 'default' }: { variant?: 'default' | 'subtle' | 'light' }) {
  if (variant === 'light') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="cyber-grid-light absolute inset-0 opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(82,10,90,0.08),transparent_34%,rgba(30,128,249,0.06)_74%,transparent)]" />
      </div>
    );
  }

  const opacity = variant === 'subtle' ? 'opacity-20' : 'opacity-30';

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className={`cyber-grid-animated absolute inset-0 ${opacity}`} />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.07),transparent_28%,rgba(30,128,249,0.08)_68%,transparent)]" />
    </div>
  );
}
