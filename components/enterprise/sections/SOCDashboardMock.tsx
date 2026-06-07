'use client';

import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Globe2, ShieldCheck, TrendingUp } from 'lucide-react';

const alerts = [
  { level: 'Critical', msg: 'Lateral movement blocked', time: 'Now', color: 'border-red-200 bg-red-50 text-red-700' },
  { level: 'High', msg: 'Impossible travel — identity', time: '3m', color: 'border-amber-200 bg-amber-50 text-amber-800' },
  { level: 'Medium', msg: 'New admin role assigned', time: '12m', color: 'border-brand-border bg-brand-light text-brand-primary' },
];

const liveFeed = [
  'Endpoint containment — host-4421',
  'SIEM correlation rule fired',
  'Geo anomaly — login blocked',
];

function MiniChart() {
  const bars = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95];
  return (
    <div className="flex h-20 items-end gap-1">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-t bg-gradient-to-t from-brand-primary-hover to-brand-primary-light"
          initial={{ height: 0 }}
          animate={{ height: [`${h * 0.7}%`, `${h}%`, `${h * 0.85}%`] }}
          transition={{ delay: 0.2 + i * 0.04, duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        />
      ))}
    </div>
  );
}

function GraphLine() {
  return (
    <svg className="h-12 w-full" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden>
      <motion.path
        d="M0,35 Q30,28 50,22 T100,18 T150,12 T200,8"
        fill="none"
        stroke="url(#lineGrad)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'loop', repeatDelay: 1 }}
      />
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a366ab" />
          <stop offset="100%" stopColor="#520a5a" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function SOCDashboardMock({ variant = 'default' }: { variant?: 'default' | 'hero' }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`relative ${variant === 'hero' ? 'lg:scale-[1.02]' : ''}`}
    >
      <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full border border-dashed border-brand-border/40 radar-ring opacity-70" aria-hidden />

      <div
        className={`relative overflow-hidden rounded-lg border border-brand-border/80 bg-white p-1 shadow-2xl shadow-brand-primary/15 ${
          variant === 'hero' ? 'ring-1 ring-brand-border/50' : ''
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand-light/80 via-white to-brand-light/50" aria-hidden />
        <div className="relative rounded-lg border border-slate-100 bg-white p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">SOC Live</span>
              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700">REAL-TIME</span>
            </div>
            <Globe2 className="h-4 w-4 text-brand-primary" aria-hidden />
          </div>

          <div className="mb-4 grid grid-cols-2 gap-3">
            {[
              { icon: ShieldCheck, label: 'Threats blocked', val: '847' },
              { icon: TrendingUp, label: 'Risk score', val: 'Low' },
            ].map(({ icon: Icon, label, val }) => (
              <motion.div
                key={label}
                whileHover={{ scale: 1.02 }}
                className="rounded-lg border border-brand-border bg-brand-light/50 p-3"
              >
                <Icon className="mb-1 h-4 w-4 text-brand-primary" aria-hidden />
                <p className="text-lg font-bold text-slate-900">{val}</p>
                <p className="text-[10px] uppercase tracking-wider text-slate-500">{label}</p>
              </motion.div>
            ))}
          </div>

          <p className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <Activity className="h-3 w-3 text-brand-primary" aria-hidden />
            Threat velocity (24h)
          </p>
          <MiniChart />
          <GraphLine />

          <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Alert queue</p>
          <div className="space-y-2">
            {alerts.map((a, i) => (
              <motion.div
                key={a.msg}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.15, repeat: Infinity, repeatDelay: 8, repeatType: 'loop' }}
                className={`flex items-center justify-between rounded-lg border px-3 py-2 ${a.color}`}
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span className="text-xs font-medium">{a.msg}</span>
                </div>
                <span className="text-[10px] opacity-70">{a.time}</span>
              </motion.div>
            ))}
          </div>

          <p className="mb-2 mt-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Live feed</p>
          <div className="space-y-1.5">
            {liveFeed.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                className="truncate rounded bg-slate-50 px-2 py-1 text-[10px] text-slate-600"
              >
                › {line}
              </motion.p>
            ))}
          </div>

          <motion.div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              className="h-full bg-gradient-to-r from-brand-primary via-brand-primary-hover to-brand-link"
              animate={{ width: ['40%', '78%', '65%', '90%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
