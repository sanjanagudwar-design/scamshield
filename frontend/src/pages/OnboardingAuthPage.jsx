import { useState } from 'react';
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  PhoneCall,
} from 'lucide-react';

const PREVIEW_ROWS = [
  { rule: 'OTP / PIN request', match: 'OTP 482913', pts: '+35', level: 'danger' },
  { rule: 'Lookalike bank domain', match: 'sbi-kyc-verify.com', pts: '+35', level: 'danger' },
  { rule: 'Urgency / fear tactic', match: 'blocked today', pts: '+25', level: 'warn' },
];

export default function OnboardingAuthPage({ onAuthenticated, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;
    const displayName = mode === 'signup' && name.trim() ? name.trim() : email.split('@')[0];
    const user = { name: displayName, email: email.trim(), guest: false };
    localStorage.setItem('scamshield-user', JSON.stringify(user));
    onAuthenticated(user);
  }

  function handleGuest() {
    const guest = { name: 'Guest', email: '', guest: true };
    localStorage.setItem('scamshield-user', JSON.stringify(guest));
    onAuthenticated(guest);
  }

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#E6EDF3] flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-[#232933]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#12161C] border border-[#232933] text-[#2F81F7]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-[#E6EDF3]">
              ScamShield
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline text-[#8B949E] hover:text-[#E6EDF3] transition-colors"
            >
              cybercrime.gov.in
            </a>
            <a
              href="tel:1930"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#232933] bg-[#12161C] text-[#E6EDF3] hover:border-[#F85149]/60 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#F85149]" />
              Helpline 1930
            </a>
          </div>
        </div>
      </header>

      {/* Main Split View — Sharp Security Layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 lg:py-16 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* LEFT: Headline + Structured Rule Engine Table */}
        <section className="lg:col-span-7 space-y-8 animate-fade-in-up">
          <div className="space-y-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[#2F81F7]">
              India Fraud Protection &middot; EN / हिन्दी / मराठी
            </p>
            <h1 className="text-4xl sm:text-[2.75rem] font-semibold tracking-[-0.03em] leading-[1.1] text-[#E6EDF3]">
              Verify every message before you trust it.
            </h1>
            <p className="text-[15px] text-[#8B949E] max-w-lg leading-relaxed">
              Deterministic rules inspect suspicious SMS, UPI requests, job offers, and links —
              scoring risk from 0 to 100 without ever opening a link or saving unchecked messages.
            </p>
          </div>

          {/* Structured SMS Scan Table */}
          <div className="ss-card rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#232933] flex items-center justify-between gap-2 bg-[#161B22]">
              <span className="text-xs font-medium text-[#E6EDF3]">Sample SMS Scan</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#F85149]/15 text-[#FF7B72] border border-[#F85149]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F85149]" />
                90 / 100 &middot; HIGH RISK
              </span>
            </div>

            <div className="px-4 py-3 border-b border-[#232933] text-xs font-mono leading-relaxed text-[#C9D1D9] bg-[#0B0D10]">
              &ldquo;URGENT: Your SBI account will be{' '}
              <span className="bg-[#D29922]/20 text-[#E3B341] px-1 rounded">blocked today</span>.
              Share <span className="bg-[#F85149]/20 text-[#FF7B72] px-1 rounded">OTP 482913</span> at{' '}
              <span className="bg-[#F85149]/20 text-[#FF7B72] px-1 rounded">sbi-kyc-verify.com</span>&rdquo;
            </div>

            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#232933] text-[#8B949E]">
                  <th className="px-4 py-2 font-medium">Triggered rule</th>
                  <th className="px-4 py-2 font-medium">Matched text</th>
                  <th className="px-4 py-2 font-medium text-right">Score</th>
                </tr>
              </thead>
              <tbody>
                {PREVIEW_ROWS.map((row) => (
                  <tr key={row.rule} className="border-b border-[#232933] last:border-b-0">
                    <td className="px-4 py-2.5 text-[#E6EDF3]">{row.rule}</td>
                    <td className="px-4 py-2.5 font-mono text-[#8B949E]">{row.match}</td>
                    <td
                      className={`px-4 py-2.5 font-mono font-semibold text-right ${
                        row.level === 'danger' ? 'text-[#FF7B72]' : 'text-[#E3B341]'
                      }`}
                    >
                      {row.pts}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#8B949E]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3FB950]" /> Links never opened
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3FB950]" /> OTP &amp; phones masked
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3FB950]" /> Never says &ldquo;100% safe&rdquo;
            </span>
          </div>
        </section>

        {/* RIGHT: Sharp Flat Login / Sign Up Card */}
        <section className="lg:col-span-5 animate-fade-in-up">
          <div className="ss-card rounded-xl p-6 sm:p-8 max-w-sm w-full mx-auto lg:ml-auto">
            <div className="grid grid-cols-2 border-b border-[#232933] mb-6 -mx-6 sm:-mx-8 px-6 sm:px-8">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'border-[#2F81F7] text-[#E6EDF3]'
                    : 'border-transparent text-[#8B949E] hover:text-[#E6EDF3]'
                }`}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'border-[#2F81F7] text-[#E6EDF3]'
                    : 'border-transparent text-[#8B949E] hover:text-[#E6EDF3]'
                }`}
              >
                Sign up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-medium text-[#C9D1D9] mb-1.5">
                    Full name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8B949E] absolute left-3 top-2.5" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="ss-input w-full rounded-md pl-9 pr-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#C9D1D9] mb-1.5">
                  Email address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8B949E] absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="ss-input w-full rounded-md pl-9 pr-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C9D1D9] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8B949E] absolute left-3 top-2.5" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="ss-input w-full rounded-md pl-9 pr-9 py-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3 top-2.5 text-[#8B949E] hover:text-[#E6EDF3] cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-[#2F81F7] hover:bg-[#388BFD] text-white text-sm font-medium py-2.5 transition-colors cursor-pointer"
              >
                {mode === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </form>

            <div className="mt-4 pt-4 border-t border-[#232933]">
              <button
                type="button"
                onClick={handleGuest}
                className="w-full rounded-md border border-[#232933] bg-[#0B0D10] hover:border-[#30363D] hover:bg-[#161B22] text-[#C9D1D9] text-sm font-medium py-2 transition-colors cursor-pointer"
              >
                Continue as Guest
              </button>
            </div>

            <p className="mt-4 text-center text-[11px] text-[#8B949E]">
              Local demo session &middot; no credentials leave your browser.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
