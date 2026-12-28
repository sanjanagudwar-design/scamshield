import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchCheck, Lock, Link2Off, Loader2, AlertCircle } from 'lucide-react';
import { checkMessage } from '../api.js';

const EXAMPLES = [
  {
    label: 'Bank KYC / OTP SMS',
    text: 'URGENT: Your SBI account will be blocked today! Share your OTP 482913 and update KYC immediately at https://sbi-kyc-verify.com',
  },
  {
    label: 'Fake Part-Time Job',
    text: 'Congratulations! Selected directly with no interview. Earn Rs 5000 daily from home. Pay Rs 499 registration fee to start today.',
  },
  {
    label: 'UPI Cashback Scam',
    text: 'You received a cashback refund! Enter your UPI PIN to receive money now. Hurry, offer expires today.',
  },
  {
    label: 'Normal Message',
    text: 'Hey, are we still meeting at the coffee shop around 5 PM today?',
  },
];

export default function HomePage() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setError('Please paste a message, job offer, UPI request, or link first.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const result = await checkMessage(trimmed, 'en');
      navigate('/result', { state: { result } });
    } catch (err) {
      setError(
        err.message ||
          'Could not reach the ScamShield API. Make sure the Spring Boot backend is running on port 8080.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
      <div className="text-center mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 mb-4">
          Built for India — SMS, WhatsApp, Jobs, UPI &amp; Links
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
          Check before you click, pay, or share.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Paste any suspicious message, job offer, UPI request, or link. ScamShield spots red flags
          using clear rules — without ever opening the link.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm"
      >
        <label htmlFor="message-input" className="block text-sm font-semibold mb-2">
          Paste message or link
        </label>
        <textarea
          id="message-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={5000}
          rows={6}
          placeholder="Example: URGENT: Your account will be blocked today. Share OTP or click https://bit.ly/..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-4 text-base focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-y"
        />

        <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{text.length} / 5000 characters</span>
          {text && (
            <button
              type="button"
              onClick={() => setText('')}
              className="hover:underline text-slate-600 dark:text-slate-300"
            >
              Clear
            </button>
          )}
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-3 text-sm text-red-700 dark:text-red-300">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold py-3.5 px-6 text-base transition-colors cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Checking...
            </>
          ) : (
            <>
              <SearchCheck className="w-5 h-5" />
              Check Now
            </>
          )}
        </button>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            Messages are not saved
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Link2Off className="w-3.5 h-3.5 text-emerald-600" />
            Links are never opened
          </span>
        </div>
      </form>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 text-center">
          Try an example
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => {
                setText(ex.text);
                setError('');
              }}
              className="px-3 py-1.5 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors cursor-pointer"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
