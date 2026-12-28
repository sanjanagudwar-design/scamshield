import { useEffect, useState } from 'react';
import { ShieldAlert, EyeOff, RefreshCw, AlertCircle } from 'lucide-react';
import { fetchReports } from '../api.js';

const LEVEL_BADGE = {
  HIGH: 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300',
  MEDIUM: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  NO_RED_FLAGS: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
};

export default function CommunityReportsPage({ t }) {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load(level) {
    setLoading(true);
    setError('');
    try {
      const data = await fetchReports(level);
      setReports(Array.isArray(data) ? data : []);
    } catch {
      setError(
        'Could not load community reports right now. Make sure the Spring Boot backend and PostgreSQL database are running.'
      );
      setReports([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(filter);
  }, [filter]);

  return (
    <section className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{t.navReports}</h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            Anonymous scam messages shared by users in India to help warn others.
          </p>
        </div>

        <button
          type="button"
          onClick={() => load(filter)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
        <EyeOff className="w-4 h-4 shrink-0 text-emerald-600" />
        <span>
          Personal details such as phone numbers, account numbers, card numbers, OTPs, and UPI IDs
          are automatically masked before saving.
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {['ALL', 'HIGH', 'MEDIUM'].map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setFilter(level)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              filter === level
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            {level === 'ALL' ? 'All Reports' : t.levels[level] || level}
          </button>
        ))}
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 p-4 text-sm text-amber-800 dark:text-amber-300">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && reports.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-slate-500 dark:text-slate-400">
          <ShieldAlert className="w-10 h-10 mx-auto mb-3 opacity-60" />
          <p className="font-medium">No community reports yet.</p>
          <p className="text-xs mt-1">
            After checking a suspicious message, you can choose to report it anonymously.
          </p>
        </div>
      )}

      <div className="space-y-4">
        {reports.map((report) => (
          <article
            key={report.id}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    LEVEL_BADGE[report.riskLevel] || LEVEL_BADGE.NO_RED_FLAGS
                  }`}
                >
                  {t.levels[report.riskLevel] || report.riskLevel} ({report.riskScore}/100)
                </span>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {report.category}
                </span>
              </div>
              <time className="text-xs text-slate-500 dark:text-slate-400">
                {new Date(report.createdAt).toLocaleString()}
              </time>
            </div>
            <p className="text-sm whitespace-pre-wrap break-words text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5">
              {report.maskedMessage}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
