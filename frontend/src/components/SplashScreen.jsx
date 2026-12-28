import { useEffect, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function SplashScreen({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1200;
    const timer = setInterval(() => {
      const pct = Math.min(100, Math.round(((Date.now() - start) / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(onDone, 180);
      }
    }, 20);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0D10] px-6">
      <div className="flex flex-col items-center w-64 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#12161C] border border-[#232933] text-[#2F81F7] mb-5">
          <ShieldCheck className="w-6 h-6" strokeWidth={2} />
        </div>
        <h1 className="text-xl font-semibold tracking-tight text-[#E6EDF3]">ScamShield</h1>
        <p className="mt-1 text-xs text-[#8B949E]">Initializing rule engine</p>

        <div className="mt-6 h-[2px] w-full bg-[#232933] overflow-hidden rounded-full">
          <div
            className="h-full bg-[#2F81F7] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          type="button"
          onClick={onDone}
          className="mt-6 text-xs text-[#8B949E] hover:text-[#E6EDF3] transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
