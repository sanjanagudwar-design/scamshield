import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Shield,
  Sparkles,
  Flag,
  Copy,
  Check,
  X,
} from 'lucide-react';
import RiskGauge from '../components/RiskGauge.jsx';
import HighlightedMessage from '../components/HighlightedMessage.jsx';
import { submitReport } from '../api.js';

export default function ResultPage({ t }) {
  const location = useLocation();
  const result = location.state?.result;
  const [reporting, setReporting] = useState(false);
  const [reported, setReported] = useState(false);
  const [reportError, setReportError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!result) {
    return (
      <section className="max-w-2xl mx-auto px-4 py-16 text-center">
        <Shield className="w-10 h-10 mx-auto text-[#8B949E] mb-4" />
        <h1 className="text-xl font-semibold text-[#E6EDF3]">{t.noResultTitle}</h1>
        <p className="mt-2 text-sm text-[#8B949E]">{t.noResultBody}</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#2F81F7] hover:bg-[#388BFD] text-white text-sm font-medium px-4 py-2"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backToCheck}
        </Link>
      </section>
    );
  }

  async function handleConfirmReport() {
    setShowConfirm(false);
    setReporting(true);
    setReportError('');
    try {
      const category = result.matches?.[0]?.category || 'GENERAL';
      await submitReport(result.originalText, category);
      setReported(true);
    } catch (err) {
      setReportError(err.message || 'Could not save report (backend/PostgreSQL may be offline).');
    } finally {
      setReporting(false);
    }
  }

  function handleCopyWarning() {
    const levelLabel = t.levels[result.riskLevel] || result.riskLabel;
    const summary = `ScamShield Warning — ${levelLabel} (${result.score}/100)\n` +
      `Red flags found: ${result.matches.length}\n` +
      `Do NOT click suspicious links or share OTP/UPI PIN. If scammed in India, call 1930 or visit cybercrime.gov.in.`;
    navigator.clipboard?.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const safetyNote =
    result.riskLevel === 'NO_RED_FLAGS' ? t.safetyNoGuarantee : t.safetyRulesNote;

  return (
    <section className="max-w-3xl mx-auto px-4 py-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B949E] hover:text-[#E6EDF3]"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.checkAnother}
        </Link>

        <button
          type="button"
          onClick={handleCopyWarning}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#232933] bg-[#12161C] text-xs font-medium text-[#C9D1D9] hover:border-[#30363D] hover:text-[#E6EDF3] cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#3FB950]" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Warning copied' : 'Copy warning summary'}
        </button>
      </div>

      {result.isLocalPreview && (
        <div className="rounded-md border border-[#D29922]/40 bg-[#D29922]/10 px-3.5 py-2.5 text-xs text-[#E3B341]">
          Running in local preview mode because the Spring Boot API on port 8080 is offline.
        </div>
      )}

      <RiskGauge
        score={result.score}
        riskLevel={result.riskLevel}
        riskLabel={result.riskLabel}
        t={t}
      />

      <div className="ss-card rounded-xl p-5">
        <h2 className="text-sm font-semibold text-[#E6EDF3] mb-3">{t.highlightsTitle}</h2>
        <div className="rounded-lg bg-[#0B0D10] border border-[#232933] p-4 text-sm font-mono">
          <HighlightedMessage text={result.originalText} matches={result.matches} />
        </div>
        <p className="mt-3 text-xs text-[#8B949E]">{safetyNote}</p>
      </div>

      <div className="ss-card rounded-xl p-5 border-l-2 border-l-[#2F81F7]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E6EDF3]">
            <Sparkles className="w-4 h-4 text-[#2F81F7]" />
            {t.aiTitle}
          </h2>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#161B22] border border-[#232933] text-[#8B949E]">
            {t.aiBadge}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#C9D1D9] leading-relaxed">
          {result.aiAvailable && result.aiExplanation ? result.aiExplanation : t.aiUnavailable}
        </p>
      </div>

      <div className="ss-card rounded-xl p-5">
        <h2 className="text-sm font-semibold text-[#E6EDF3] mb-3">
          {t.redFlagsTitle} ({result.matches.length})
        </h2>
        {result.matches.length === 0 ? (
          <p className="text-xs sm:text-sm text-[#8B949E]">{t.noRedFlagsDetail}</p>
        ) : (
          <ul className="space-y-2.5">
            {result.matches.map((match, idx) => (
              <li
                key={`${match.ruleId}-${idx}`}
                className="rounded-lg border border-[#232933] bg-[#0B0D10] p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E6EDF3]">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#D29922]" />
                    &ldquo;{match.matchedText}&rdquo;
                  </span>
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-[#161B22] border border-[#232933] text-[#FF7B72]">
                    +{match.points} pts
                  </span>
                </div>
                <p className="text-xs text-[#8B949E]">
                  {t.rules[match.reasonKey] || match.reason}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="ss-card rounded-xl p-5 border-l-2 border-l-[#3FB950]">
        <h2 className="text-sm font-semibold text-[#E6EDF3] mb-3">{t.nextStepsTitle}</h2>
        <ul className="space-y-2">
          {result.nextSteps.map((step, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#C9D1D9]">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#3FB950]" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ss-card rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#8B949E] max-w-md">
          Warn others anonymously — phone numbers, accounts, OTPs, and UPI IDs are masked before saving.
        </p>
        {reported ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3FB950]">
            <CheckCircle2 className="w-4 h-4" />
            Reported anonymously
          </span>
        ) : (
          <button
            type="button"
            disabled={reporting}
            onClick={() => setShowConfirm(true)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#232933] bg-[#161B22] hover:border-[#30363D] px-3.5 py-2 text-xs font-medium text-[#E6EDF3] cursor-pointer disabled:opacity-60"
          >
            <Flag className="w-3.5 h-3.5" />
            {reporting ? 'Reporting...' : t.reportBtn}
          </button>
        )}
        {reportError && <p className="w-full text-xs text-[#FF7B72]">{reportError}</p>}
      </div>

      {/* Confirmation Modal before saving community report */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="ss-card rounded-xl p-6 max-w-md w-full space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#E6EDF3]">Confirm anonymous report</h3>
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="text-[#8B949E] hover:text-[#E6EDF3] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#8B949E] leading-relaxed">
              Only the <strong className="text-[#E6EDF3]">masked version</strong> of this message
              (with phone numbers, bank accounts, card numbers, OTPs, and UPI IDs removed) will be
              shared in Community Reports.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="px-3.5 py-1.5 rounded-md border border-[#232933] text-xs font-medium text-[#C9D1D9] hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReport}
                className="px-3.5 py-1.5 rounded-md bg-[#2F81F7] hover:bg-[#388BFD] text-white text-xs font-medium cursor-pointer"
              >
                Confirm &amp; Report
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
