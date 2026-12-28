import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User, ShieldCheck, CheckCircle2 } from 'lucide-react';

export function LoginPage({ onAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return;
    const user = { name: email.split('@')[0], email };
    localStorage.setItem('scamshield-user', JSON.stringify(user));
    onAuth?.(user);
    setDone(true);
    setTimeout(() => navigate('/'), 700);
  }

  return (
    <section className="max-w-md mx-auto px-4 py-12">
      <div className="neon-card rounded-3xl p-7 sm:p-8 border-[#00d4ff]/50">
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00d4ff] bg-[#00d4ff]/10 text-[#00d4ff] neon-glow-blue">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#00d4ff]">Login to ScamShield</h1>
          <p className="text-xs text-slate-400 mt-1">
            Demo session — backend JWT authentication can be connected next.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#00d4ff] absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-black/70 border border-[#00d4ff]/40 pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00ff9d]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#ff7b00] absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl bg-black/70 border border-[#ff7b00]/40 pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00ff9d]"
              />
            </div>
          </div>

          {done && (
            <div className="flex items-center gap-2 text-xs text-[#00ff9d] bg-[#00ff9d]/10 border border-[#00ff9d]/40 rounded-xl p-2.5">
              <CheckCircle2 className="w-4 h-4" />
              Signed in! Redirecting...
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#00d4ff] hover:bg-[#33ddff] text-black font-extrabold py-3 text-sm neon-glow-blue transition-all cursor-pointer"
          >
            Sign In
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-[#00ff9d] font-semibold hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </section>
  );
}

export function SignupPage({ onAuth }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !email || !password) return;
    const user = { name, email };
    localStorage.setItem('scamshield-user', JSON.stringify(user));
    onAuth?.(user);
    setDone(true);
    setTimeout(() => navigate('/'), 700);
  }

  return (
    <section className="max-w-md mx-auto px-4 py-12">
      <div className="neon-card rounded-3xl p-7 sm:p-8 border-[#00ff9d]/50">
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00ff9d] bg-[#00ff9d]/10 text-[#00ff9d] neon-glow-green">
            <User className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold text-[#00ff9d]">Create Account</h1>
          <p className="text-xs text-slate-400 mt-1">
            Save preferences &amp; stay ahead of scams. (Local demo mode)
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-[#00ff9d] absolute left-3.5 top-3.5" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full rounded-xl bg-black/70 border border-[#00ff9d]/40 pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00d4ff]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#00d4ff] absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl bg-black/70 border border-[#00d4ff]/40 pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00ff9d]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#ff7b00] absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-xl bg-black/70 border border-[#ff7b00]/40 pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00ff9d]"
              />
            </div>
          </div>

          {done && (
            <div className="flex items-center gap-2 text-xs text-[#00ff9d] bg-[#00ff9d]/10 border border-[#00ff9d]/40 rounded-xl p-2.5">
              <CheckCircle2 className="w-4 h-4" />
              Account created! Redirecting...
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#00ff9d] hover:bg-[#33ffb1] text-black font-extrabold py-3 text-sm neon-glow-green transition-all cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-[#00d4ff] font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
