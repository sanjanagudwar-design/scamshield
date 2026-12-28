import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertTriangle, Shield } from 'lucide-react';
import RiskGauge from '../components/RiskGauge.jsx';
import HighlightedMessage from '../components/HighlightedMessage.jsx';

export default function ResultPage() {
  const location = useLocation();
  const result = location.state?.result;

  if (!result) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-16 text-center">
        <Shield className="w-12 h-12 mx-auto text-slate-400 mb-4" />
        <h1 className="text-2xl font-bold">No result to show yet</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Paste a message or link on the home page to check it for scam red flags.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Check
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          Check another message
        </Link>
      </div>

      <RiskGauge
        score={result.score}
        riskLevel={result.riskLevel}
        riskLabel={result.riskLabel}
      />

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <h2 className="text-lg font-bold mb-3">Submitted text with highlights</h2>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
          <HighlightedMessage text={result.originalText} matches={result.matches} />
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {result.safetyNote}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <h2 className="text-lg font-bold mb-4">
          {result.matches.length > 0
            ? `Red flags found (${result.matches.length})`
            : 'Red flags found (0)'}
        </h2>
        {result.matches.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            None of ScamShield&apos;s common rules triggered. Always stay alert and verify directly
            before sharing personal details or sending money.
          </p>
        ) : (
          <ul className="space-y-3">
            {result.matches.map((match, idx) => (
              <li
                key={`${match.ruleId}-${idx}`}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-sm">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    &ldquo;{match.matchedText}&rdquo;
                  </span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    +{match.points} pts
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{match.reason}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-6">
        <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-200 mb-3">
          What to do next
        </h2>
        <ul className="space-y-2.5">
          {result.nextSteps.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-emerald-950 dark:text-emerald-100"
            >
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
