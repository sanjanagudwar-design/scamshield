import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createWorker } from 'tesseract.js';
import {
  SearchCheck,
  Lock,
  Link2Off,
  Loader2,
  AlertCircle,
  MessageSquareText,
  ImagePlus,
  Mic,
  MicOff,
  ShieldAlert,
  Briefcase,
  Smartphone,
  PhoneCall,
  EyeOff,
  ScanText,
} from 'lucide-react';
import { checkMessage } from '../api.js';
import { runLocalPreviewCheck } from '../lib/localPreview.js';

const EXAMPLES = [
  {
    label: 'Bank KYC / OTP',
    dot: 'bg-[#F85149]',
    text: 'URGENT: Your SBI account will be blocked today! Share your OTP 482913 and update KYC immediately at https://sbi-kyc-verify.com',
  },
  {
    label: 'Fake Job Offer',
    dot: 'bg-[#D29922]',
    text: 'Congratulations! Selected directly with no interview. Earn Rs 5000 daily from home. Pay Rs 499 registration fee to start today.',
  },
  {
    label: 'UPI Cashback',
    dot: 'bg-[#2F81F7]',
    text: 'You received a cashback refund! Enter your UPI PIN to receive money now. Hurry, offer expires today.',
  },
  {
    label: 'Clean Example',
    dot: 'bg-[#3FB950]',
    text: 'Hey, are we still meeting at the coffee shop around 5 PM today?',
  },
];

const CATEGORIES = [
  { icon: ShieldAlert, title: 'OTP & KYC Phishing', desc: 'Bank impersonation asking for OTP, PIN, or KYC.', color: 'text-[#F85149]' },
  { icon: Smartphone, title: 'UPI & QR Traps', desc: 'Detects collect-request wording and fake refunds.', color: 'text-[#D29922]' },
  { icon: Briefcase, title: 'Fake Job Offers', desc: 'No-interview jobs and upfront registration fees.', color: 'text-[#2F81F7]' },
  { icon: Link2Off, title: 'Suspicious Links', desc: 'Shorteners, raw IPs, and lookalike domains.', color: 'text-[#3FB950]' },
];

export default function HomePage({ language, t }) {
  const [tab, setTab] = useState('text');
  const [text, setText] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [imageName, setImageName] = useState('');
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrStatus, setOcrStatus] = useState('');
  const [audioName, setAudioName] = useState('');
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);

    // Real 100% client-side OCR via Tesseract.js (image never leaves the browser)
    setOcrLoading(true);
    setOcrProgress(0);
    setOcrStatus('Preparing OCR engine...');
    let worker;
    try {
      worker = await createWorker('eng', 1, {
        logger: (m) => {
          if (m.status) setOcrStatus(m.status);
          if (typeof m.progress === 'number') setOcrProgress(Math.round(m.progress * 100));
        },
      });
      const {
        data: { text: extracted },
      } = await worker.recognize(file);
      const cleaned = (extracted || '').trim();
      if (cleaned) {
        setText(cleaned);
        setOcrStatus('Text extracted — review below and click Check Now.');
      } else {
        setOcrStatus('No clear text detected. Try a sharper screenshot or type it below.');
      }
    } catch {
      setOcrStatus('');
      setError('Could not extract text from this image. You can type the message manually below.');
    } finally {
      if (worker) {
        await worker.terminate().catch(() => {});
      }
      setOcrLoading(false);
    }
  }

  function toggleVoiceRecording() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Live speech recognition works in Chrome or Edge. You can also type what the caller said.');
      return;
    }
    setError('');
    const rec = new SpeechRecognition();
    rec.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN';
    rec.interimResults = false;
    setRecording(true);
    rec.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      setText((prev) => (prev ? `${prev} ${spoken}` : spoken));
    };
    rec.onerror = () => setError('Could not capture voice clearly.');
    rec.onend = () => setRecording(false);
    rec.start();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) {
      setError(t.emptyError);
      return;
    }
    setError('');
    setLoading(true);
    try {
      const result = await checkMessage(trimmed, language);
      navigate('/result', { state: { result } });
    } catch {
      navigate('/result', { state: { result: runLocalPreviewCheck(trimmed) } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <section className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#E6EDF3]">
          Check a message, job offer, UPI request, or link
        </h1>
        <p className="text-sm text-[#8B949E] max-w-2xl">{t.heroSubtitle}</p>
      </section>

      {/* Main Flat Scanner Card */}
      <section className="ss-card rounded-xl overflow-hidden">
        <div className="flex items-center gap-1 border-b border-[#232933] bg-[#161B22] px-3 pt-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setTab('text')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'text'
                ? 'border-[#2F81F7] text-[#E6EDF3]'
                : 'border-transparent text-[#8B949E] hover:text-[#E6EDF3]'
            }`}
          >
            <MessageSquareText className="w-3.5 h-3.5" /> Text / Link
          </button>
          <button
            type="button"
            onClick={() => setTab('image')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'image'
                ? 'border-[#2F81F7] text-[#E6EDF3]'
                : 'border-transparent text-[#8B949E] hover:text-[#E6EDF3]'
            }`}
          >
            <ImagePlus className="w-3.5 h-3.5" /> Screenshot (OCR)
          </button>
          <button
            type="button"
            onClick={() => setTab('voice')}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'voice'
                ? 'border-[#2F81F7] text-[#E6EDF3]'
                : 'border-transparent text-[#8B949E] hover:text-[#E6EDF3]'
            }`}
          >
            <Mic className="w-3.5 h-3.5" /> Voice Call
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
          {tab === 'image' && (
            <div className="rounded-lg border border-dashed border-[#30363D] bg-[#0B0D10] p-5 text-center">
              <ScanText className="w-6 h-6 mx-auto text-[#2F81F7] mb-2" />
              <p className="text-sm font-medium text-[#E6EDF3]">
                Upload SMS, WhatsApp, or UPI screenshot
              </p>
              <p className="text-xs text-[#8B949E] mt-1">
                Private in-browser OCR extracts the text automatically — your image never leaves
                your device.
              </p>
              <label className="mt-3 inline-block px-3.5 py-1.5 rounded-md border border-[#30363D] bg-[#161B22] hover:bg-[#1F252E] text-[#E6EDF3] text-xs font-medium cursor-pointer">
                {ocrLoading ? 'Scanning image...' : 'Choose image'}
                <input
                  type="file"
                  accept="image/*"
                  disabled={ocrLoading}
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              {ocrLoading && (
                <div className="mt-4 max-w-xs mx-auto space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-[#232933] overflow-hidden">
                    <div
                      className="h-full bg-[#2F81F7] transition-all duration-150"
                      style={{ width: `${ocrProgress}%` }}
                    />
                  </div>
                  <p className="text-[11px] font-mono text-[#8B949E]">
                    {ocrStatus} ({ocrProgress}%)
                  </p>
                </div>
              )}

              {!ocrLoading && ocrStatus && (
                <p className="mt-3 text-xs text-[#3FB950]">{ocrStatus}</p>
              )}

              {imagePreview && (
                <div className="mt-3">
                  <img
                    src={imagePreview}
                    alt={imageName}
                    className="max-h-48 mx-auto rounded-md border border-[#232933]"
                  />
                </div>
              )}
            </div>
          )}

          {tab === 'voice' && (
            <div className="rounded-lg border border-[#232933] bg-[#0B0D10] p-5 text-center space-y-2.5">
              <button
                type="button"
                onClick={toggleVoiceRecording}
                className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  recording
                    ? 'border-[#F85149] bg-[#F85149]/15 text-[#F85149]'
                    : 'border-[#232933] bg-[#161B22] text-[#2F81F7] hover:border-[#2F81F7]'
                }`}
              >
                {recording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              <p className="text-xs font-medium text-[#E6EDF3]">
                {recording
                  ? 'Listening... speak clearly'
                  : 'Tap microphone to transcribe a suspicious call'}
              </p>
              <label className="inline-block text-xs text-[#2F81F7] hover:underline cursor-pointer">
                Attach audio file (preview)
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => setAudioName(e.target.files?.[0]?.name || '')}
                  className="hidden"
                />
              </label>
              {audioName && <p className="text-xs text-[#3FB950] font-mono">{audioName}</p>}
            </div>
          )}

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={5000}
            rows={5}
            placeholder={t.inputPlaceholder}
            className="ss-input w-full rounded-lg p-3.5 text-sm font-mono placeholder-[#6E7681] resize-y"
          />

          {error && (
            <div className="rounded-md border border-[#F85149]/40 bg-[#F85149]/10 p-3 flex items-center gap-2 text-xs text-[#FF7B72]">
              <AlertCircle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-4 text-xs text-[#8B949E]">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#3FB950]" /> Not saved
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Link2Off className="w-3.5 h-3.5 text-[#2F81F7]" /> Links never opened
              </span>
              <span className="inline-flex items-center gap-1.5">
                <EyeOff className="w-3.5 h-3.5 text-[#D29922]" /> PII masked
              </span>
            </div>

            <button
              type="submit"
              disabled={loading || ocrLoading}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#2F81F7] hover:bg-[#388BFD] text-white text-sm font-medium px-5 py-2.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <SearchCheck className="w-4 h-4" />}
              {loading ? t.checking : t.checkNow}
            </button>
          </div>
        </form>

        <div className="px-5 sm:px-6 py-3 border-t border-[#232933] bg-[#0B0D10] flex flex-wrap items-center gap-2">
          <span className="text-[11px] text-[#8B949E] mr-1">Examples:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => {
                setTab('text');
                setText(ex.text);
                setError('');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs border border-[#232933] bg-[#12161C] text-[#C9D1D9] hover:border-[#30363D] hover:text-[#E6EDF3] transition-colors cursor-pointer"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${ex.dot}`} />
              {ex.label}
            </button>
          ))}
        </div>
      </section>

      {/* Clean 4-column Rule Reference */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div key={cat.title} className="ss-card rounded-lg p-4">
              <Icon className={`w-4 h-4 mb-2.5 ${cat.color}`} />
              <h3 className="text-sm font-medium text-[#E6EDF3]">{cat.title}</h3>
              <p className="text-xs text-[#8B949E] mt-1 leading-relaxed">{cat.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Emergency Strip */}
      <section className="ss-card rounded-lg p-4 flex flex-wrap items-center justify-between gap-4 border-l-2 border-l-[#F85149]">
        <div className="flex items-center gap-3">
          <PhoneCall className="w-5 h-5 text-[#F85149] shrink-0" />
          <div>
            <h3 className="text-sm font-medium text-[#E6EDF3]">
              Already paid money or shared an OTP?
            </h3>
            <p className="text-xs text-[#8B949E]">
              Report immediately to India&apos;s National Cyber Crime Helpline.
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
            className="px-3.5 py-1.5 rounded-md border border-[#232933] bg-[#161B22] text-[#E6EDF3] hover:border-[#30363D] text-xs font-medium"
          >
            cybercrime.gov.in
          </a>
        </div>
      </section>
    </div>
  );
}
