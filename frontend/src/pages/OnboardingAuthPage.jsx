import { useState } from 'react';
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  PhoneCall,
  ArrowDown,
  ShieldAlert,
  Link2Off,
  Cpu,
  Smartphone,
  Briefcase,
} from 'lucide-react';

const PREVIEW_ROWS = [
  { rule: 'OTP / PIN request', match: 'OTP 482913', pts: '+35', level: 'danger' },
  { rule: 'Lookalike bank domain', match: 'sbi-kyc-verify.com', pts: '+35', level: 'danger' },
  { rule: 'Urgency / fear tactic', match: 'blocked today', pts: '+25', level: 'warn' },
];

const RULES = [
  { icon: ShieldAlert, title: 'OTP & KYC Requests', desc: 'Flags messages asking for OTP, UPI PIN, MPIN, CVV, Aadhaar, or PAN.' },
  { icon: Smartphone, title: 'Upfront Fees & UPI Traps', desc: 'Catches registration fees, deposits, and "enter PIN to receive money".' },
  { icon: Briefcase, title: 'Easy Money & Fake Jobs', desc: 'Spots lottery wins, daily-income tasks, and no-interview job offers.' },
  { icon: Link2Off, title: 'Suspicious Links', desc: 'Text-only checks for shorteners, raw IPs, punycode, and lookalike banks.' },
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
      <header className="sticky top-0 z-20 border-b border-[#232933] bg-[#0B0D10]/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#12161C] border border-[#232933] text-[#2F81F7]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-[#E6EDF3]">
              ScamShield
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <a
              href="#introduction"
              className="hidden sm:inline text-[#8B949E] hover:text-[#E6EDF3] transition-colors"
            >
              About
            </a>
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

      {/* SECTION 1 (TOP): Dedicated Login / Sign Up Page */}
      <section className="max-w-md w-full mx-auto px-6 pt-12 pb-10 sm:pt-16 animate-fade-in-up">
        <div className="text-center mb-6 space-y-2">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#12161C] border border-[#232933] text-[#2F81F7] mx-auto">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#E6EDF3]">
            {mode === 'login' ? 'Sign in to ScamShield' : 'Create your account'}
          </h1>
          <p className="text-sm text-[#8B949E]">
            Verify suspicious SMS, UPI requests, job offers &amp; links in India.
          </p>
        </div>

        <div className="ss-card rounded-xl p-6 sm:p-7">
          <div className="grid grid-cols-2 border-b border-[#232933] mb-5 -mx-6 sm:-mx-7 px-6 sm:px-7">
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
              {mode === 'login' ? 'Sign in & Enter Platform' : 'Create account & Enter Platform'}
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
          <p className="mt-3 text-center text-[11px] text-[#8B949E]">
            Local demo session &middot; credentials stay in your browser.
          </p>
        </div>

        <a
          href="#introduction"
          className="mt-6 flex items-center justify-center gap-1.5 text-xs text-[#8B949E] hover:text-[#E6EDF3] transition-colors"
        >
          <span>Scroll down to learn how ScamShield works</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </section>

      {/* SECTION 2 (DOWN SIDE): Introduction & Platform Details */}
      <section
        id="introduction"
        className="border-t border-[#232933] bg-[#0E1116] py-16 px-6"
      >
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#2F81F7]">
              Introduction
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#E6EDF3]">
              Built to stop digital fraud before it happens.
            </h2>
            <p className="text-sm text-[#8B949E] leading-relaxed">
              ScamShield is a safety-first platform for people in India. Before you click a link,
              pay a fee, share an OTP, or forward a job offer, paste it into ScamShield to see a
              transparent 0–100 rule-based risk score.
            </p>
          </div>

          {/* Sample Scan Table */}
          <div className="ss-card rounded-xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#232933] flex items-center justify-between gap-2 bg-[#161B22]">
              <span className="text-xs font-medium text-[#E6EDF3]">Example SMS Scan</span>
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
                  <th className="px-4 py-2 font-medium text-right">Points</th>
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

          {/* 4 Detection Rules */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RULES.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.title} className="ss-card rounded-lg p-4">
                  <Icon className="w-4 h-4 text-[#2F81F7] mb-2.5" />
                  <h3 className="text-sm font-medium text-[#E6EDF3]">{r.title}</h3>
                  <p className="text-xs text-[#8B949E] mt-1 leading-relaxed">{r.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Safety Rules Strip */}
          <div className="ss-card rounded-xl p-5 flex flex-wrap items-center justify-between gap-4 border-l-2 border-l-[#3FB950]">
            <div className="flex items-start gap-3">
              <Cpu className="w-5 h-5 text-[#3FB950] mt-0.5 shrink-0" />
              <div className="text-xs text-[#8B949E] space-y-1">
                <p className="text-sm font-medium text-[#E6EDF3]">Core Safety Guarantees</p>
                <p>
                  Links are never opened &bull; Checked messages are never saved unless reported
                  &bull; OTPs, phones &amp; account numbers are masked automatically &bull; Never
                  calls any message &ldquo;100% safe&rdquo;.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <a
                href="tel:1930"
                className="px-3.5 py-1.5 rounded-md bg-[#F85149] hover:bg-[#ff6b63] text-white text-xs font-semibold"
              >
                Call 1930
              </a>
              <a
                href="https://cybercrime.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-md border border-[#232933] bg-[#161B22] text-[#E6EDF3] text-xs font-medium"
              >
                cybercrime.gov.in
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
