import { AlertTriangle, ShieldAlert, Info } from 'lucide-react';

const LEVEL_STYLES = {
  HIGH: {
    badge: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-900',
    bar: 'bg-red-600',
    icon: ShieldAlert,
    scoreText: 'text-red-600 dark:text-red-400',
  },
  MEDIUM: {
    badge: 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
    bar: 'bg-amber-500',
    icon: AlertTriangle,
    scoreText: 'text-amber-600 dark:text-amber-400',
  },
  NO_RED_FLAGS: {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900',
    bar: 'bg-emerald-500',
    icon: Info,
    scoreText: 'text-emerald-600 dark:text-emerald-400',
  },
};

export default function RiskGauge({ score, riskLevel, riskLabel }) {
  const style = LEVEL_STYLES[riskLevel] || LEVEL_STYLES.NO_RED_FLAGS;
  const Icon = style.icon;
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Rule-based risk score
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className={`text-5xl font-extrabold tabular-nums ${style.scoreText}`}>
              {clamped}
            </span>
            <span className="text-lg text-slate-400 font-medium">/ 100</span>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold ${style.badge}`}
        >
          <Icon className="w-4 h-4" />
          {riskLabel}
        </span>
      </div>

      <div className="mt-5 h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
          style={{ width: `${clamped}%` }}
        />
      </div>

      <div className="mt-2 flex justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>0 — No red flags</span>
        <span>25 — Medium</span>
        <span>60 — High</span>
        <span>100</span>
      </div>
    </div>
  );
}
