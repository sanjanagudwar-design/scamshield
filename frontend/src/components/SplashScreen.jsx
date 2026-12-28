import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function SplashScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 2600;
    const timer = setInterval(() => {
      const pct = Math.min(100, Math.round(((Date.now() - start) / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(onDone, 300);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D10] px-6">
      <div className="flex flex-col items-center w-72 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#12161C] border border-[#232933] text-[#2F81F7] mb-5">
          <ShieldCheck className="w-7 h-7" strokeWidth={2} />
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#E6EDF3]">ScamShield</h1>
        <p className="mt-1.5 text-xs text-[#8B949E]">
          Loading cyber-safety rules &amp; PII masker...
        </p>

        <div className="mt-6 h-[3px] w-full bg-[#232933] overflow-hidden rounded-full">
          <div
            className="h-full bg-[#2F81F7] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex w-full justify-between text-[11px] font-mono text-[#8B949E]">
          <span>Starting up</span>
          <span className="text-[#2F81F7]">{progress}%</span>
        </div>

        <button
          type="button"
          onClick={onDone}
          className="mt-7 px-4 py-1.5 rounded-md border border-[#232933] bg-[#12161C] text-xs font-medium text-[#C9D1D9] hover:border-[#2F81F7] hover:text-white transition-colors cursor-pointer"
        >
          {progress >= 100 ? 'Continue to Login →' : 'Skip →'}
        </button>
      </div>
    </div>
  );
}
