import { AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';

const LEVEL_STYLES = {
  HIGH: {
    badge: 'bg-[#F85149]/15 text-[#FF7B72] border-[#F85149]/35',
    bar: 'bg-[#F85149]',
    icon: ShieldAlert,
    scoreText: 'text-[#FF7B72]',
  },
  MEDIUM: {
    badge: 'bg-[#D29922]/15 text-[#E3B341] border-[#D29922]/35',
    bar: 'bg-[#D29922]',
    icon: AlertTriangle,
    scoreText: 'text-[#E3B341]',
  },
  NO_RED_FLAGS: {
    badge: 'bg-[#3FB950]/15 text-[#56D364] border-[#3FB950]/35',
    bar: 'bg-[#3FB950]',
    icon: CheckCircle2,
    scoreText: 'text-[#56D364]',
  },
};

export default function RiskGauge({ score, riskLevel, riskLabel, t }) {
  const style = LEVEL_STYLES[riskLevel] || LEVEL_STYLES.NO_RED_FLAGS;
  const Icon = style.icon;
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));

  return (
    <div className="ss-card rounded-xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#8B949E]">
            {t.scoreTitle}
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className={`text-5xl font-semibold font-mono tabular-nums ${style.scoreText}`}>
              {clamped}
            </span>
            <span className="text-base text-[#8B949E] font-mono">/ 100</span>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold ${style.badge}`}
        >
          <Icon className="w-3.5 h-3.5" />
          {t.levels[riskLevel] || riskLabel}
        </span>
      </div>

      <div className="mt-5 h-2 w-full rounded-full bg-[#232933] overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
          style={{ width: `${clamped}%` }}
        />
      </div>

      <div className="mt-2 flex justify-between text-[11px] font-mono text-[#8B949E]">
        <span>{t.scaleLow}</span>
        <span>{t.scaleMid}</span>
        <span>{t.scaleHigh}</span>
        <span>100</span>
      </div>
    </div>
  );
}
