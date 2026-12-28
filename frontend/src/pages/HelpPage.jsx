import { PhoneCall, Globe, ShieldCheck, Lock, Link2Off, Cpu } from 'lucide-react';

export default function HelpPage({ t }) {
  return (
    <section className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">{t.navHelp}</h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          How to use ScamShield safely, plus official cyber fraud helplines in India.
        </p>
      </div>

      <div className="rounded-2xl border border-red-200 dark:border-red-900 bg-red-50/80 dark:bg-red-950/40 p-6 space-y-4">
        <h2 className="text-xl font-bold text-red-900 dark:text-red-200">
          Already paid money or shared an OTP?
        </h2>
        <p className="text-sm text-red-900/90 dark:text-red-100/90">
          Act immediately. The faster you report financial cyber fraud in India, the better the
          chance of freezing the stolen money.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          <a
            href="tel:1930"
            className="flex items-center gap-3 rounded-xl bg-red-600 hover:bg-red-700 text-white p-4 transition-colors"
          >
            <PhoneCall className="w-6 h-6 shrink-0" />
            <div>
              <div className="text-xs opacity-90">National Cyber Fraud Helpline</div>
              <div className="text-2xl font-extrabold tracking-wide">1930</div>
            </div>
          </a>
          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-red-300 dark:border-red-800 bg-white dark:bg-slate-900 p-4 hover:border-red-500 transition-colors"
          >
            <Globe className="w-6 h-6 shrink-0 text-red-600 dark:text-red-400" />
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Official Government Portal
              </div>
              <div className="text-base font-bold text-slate-900 dark:text-slate-100">
                cybercrime.gov.in
              </div>
            </div>
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <h2 className="text-lg font-bold">How to use ScamShield</h2>
        <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700 dark:text-slate-300">
          <li>Copy any suspicious SMS, WhatsApp message, job offer, UPI request, or link.</li>
          <li>Paste it into the box on the Home page (do not click the link first).</li>
          <li>Tap <strong>Check Now</strong> to get a 0–100 score from our rules engine.</li>
          <li>Review the highlighted words, reasons, and recommended next steps.</li>
          <li>Optionally share the masked version to Community Reports to warn others.</li>
        </ol>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <Link2Off className="w-5 h-5 text-emerald-600 mb-2" />
          <h3 className="font-bold text-sm">Links are never opened</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            ScamShield only inspects the text of a link (shorteners, raw IPs, lookalike bank names,
            unusual TLDs).
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <Lock className="w-5 h-5 text-emerald-600 mb-2" />
          <h3 className="font-bold text-sm">Privacy by default</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Checked messages are never saved unless you explicitly report them — and phone numbers,
            accounts, cards, OTPs, and UPI IDs are masked first.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <Cpu className="w-5 h-5 text-emerald-600 mb-2" />
          <h3 className="font-bold text-sm">Rules decide the score</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            The 0–100 score always comes from transparent rules. AI only explains the result in
            simple words when configured.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <ShieldCheck className="w-5 h-5 text-emerald-600 mb-2" />
          <h3 className="font-bold text-sm">Never &ldquo;100% safe&rdquo;</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Even when no red flags are found, verify directly through your bank&apos;s official app
            or number before sending money or sharing OTPs.
          </p>
        </div>
      </div>
    </section>
  );
}
