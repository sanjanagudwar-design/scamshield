import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertTriangle, Shield, Sparkles, Flag } from 'lucide-react';
import RiskGauge from '../components/RiskGauge.jsx';
import HighlightedMessage from '../components/HighlightedMessage.jsx';
import { submitReport } from '../api.js';

export default function ResultPage({ t }) {
  const location = useLocation();
  const result = location.state?.result;
  const [reporting, setReporting] = useState(false);
  const [reported, setReported] = useState(false);
  const [reportError, setReportError] = useState('');

  if (!result) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-16 text-center">
        <Shield className="w-12 h-12 mx-auto text-slate-400 mb-4" />
        <h1 className="text-2xl font-bold">{t.noResultTitle}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{t.noResultBody}</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backToCheck}
        </Link>
      </section>
    );
  }

  async function handleReport() {
    setReporting(true);
    setReportError('');
    try {
      const category = result.matches?.[0]?.category || 'GENERAL';
      await submitReport(result.originalText, category);
      setReported(true);
    } catch (err) {
      setReportError(err.message || 'Could not save report right now.');
    } finally {
      setReporting(false);
    }
  }

  const safetyNote =
    result.riskLevel === 'NO_RED_FLAGS' ? t.safetyNoGuarantee : t.safetyRulesNote;

  return (
    <section className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.checkAnother}
        </Link>
      </div>

      <RiskGauge
        score={result.score}
        riskLevel={result.riskLevel}
        riskLabel={result.riskLabel}
        t={t}
      />

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <h2 className="text-lg font-bold mb-3">{t.highlightsTitle}</h2>
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
          <HighlightedMessage text={result.originalText} matches={result.matches} />
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{safetyNote}</p>
      </div>

      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h2 className="inline-flex items-center gap-2 text-lg font-bold text-indigo-950 dark:text-indigo-200">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            {t.aiTitle}
          </h2>
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-900/70 dark:text-indigo-200">
            {t.aiBadge}
          </span>
        </div>
        <p className="text-sm text-indigo-950/90 dark:text-indigo-100/90 leading-relaxed">
          {result.aiAvailable && result.aiExplanation ? result.aiExplanation : t.aiUnavailable}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <h2 className="text-lg font-bold mb-4">
          {t.redFlagsTitle} ({result.matches.length})
        </h2>
        {result.matches.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.noRedFlagsDetail}</p>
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
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {t.rules[match.reasonKey] || match.reason}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-6">
        <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-200 mb-3">
          {t.nextStepsTitle}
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

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
          Want to warn others? Your phone numbers, accounts, OTPs, and UPI IDs are masked before
          saving.
        </p>
        {reported ? (
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600">
            <CheckCircle2 className="w-4 h-4" />
            Reported anonymously
          </span>
        ) : (
          <button
            type="button"
            disabled={reporting}
            onClick={handleReport}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 px-4 py-2 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            <Flag className="w-4 h-4" />
            {reporting ? 'Reporting...' : t.reportBtn}
          </button>
        )}
        {reportError && <p className="w-full text-xs text-red-600 dark:text-red-400">{reportError}</p>}
      </div>
    </section>
  );
}
