import { useState } from 'react';
import { Mic, MicOff, Volume2, X, PhoneCall } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HELP_TIPS = {
  en: 'Welcome to ScamShield voice help. Paste any suspicious SMS, job offer, UPI request, or link on the home page. Never share your OTP, UPI PIN, or password. If you already lost money, call 1930 immediately or visit cybercrime.gov.in.',
  hi: 'ScamShield वॉइस हेल्प में आपका स्वागत है। होम पेज पर कोई भी संदिग्ध संदेश या लिंक पेस्ट करें। अपना OTP, UPI PIN या पासवर्ड कभी शेयर न करें। पैसे कटने पर तुरंत 1930 पर कॉल करें।',
  mr: 'ScamShield व्हॉइस हेल्पमध्ये आपले स्वागत आहे. कोणताही संशयास्पद संदेश किंवा लिंक होम पेजवर पेस्ट करा. OTP, UPI PIN किंवा पासवर्ड कधीही शेअर करू नका. फसवणूक झाल्यास लगेच 1930 वर कॉल करा.',
};

export default function VoiceAssistantButton({ language = 'en' }) {
  const [open, setOpen] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const navigate = useNavigate();

  function speakHelp() {
    if (!('speechSynthesis' in window)) {
      setTranscript('Text-to-speech is not supported in this browser.');
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(HELP_TIPS[language] || HELP_TIPS.en);
    utter.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN';
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setTranscript('Voice recognition works best in Chrome or Edge.');
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN';
    rec.interimResults = false;
    setListening(true);
    setTranscript('Listening... say "help", "reports", "login", or "1930"');

    rec.onresult = (event) => {
      const cmd = event.results[0][0].transcript.toLowerCase();
      setTranscript(`Heard: "${cmd}"`);
      if (cmd.includes('report')) navigate('/reports');
      else if (cmd.includes('help') || cmd.includes('1930')) navigate('/help');
      else if (cmd.includes('login') || cmd.includes('sign in')) navigate('/login');
      else if (cmd.includes('sign up')) navigate('/signup');
      else if (cmd.includes('home') || cmd.includes('check')) navigate('/');
    };
    rec.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setTranscript('Microphone permission blocked. Allow mic access in your browser bar.');
      } else if (event.error === 'no-speech') {
        setTranscript('No speech detected. Tap Speak and try again.');
      } else {
        setTranscript('Could not hear clearly. Please try again in Chrome or Edge.');
      }
    };
    rec.onend = () => setListening(false);
    rec.start();
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-72 ss-card rounded-xl p-4 text-[#E6EDF3] shadow-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-[#E6EDF3]">Voice assistant</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[#8B949E] hover:text-[#E6EDF3] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#8B949E] mb-3 leading-relaxed">
            Hear safety tips or say <strong className="text-[#E6EDF3]">&ldquo;help&rdquo;</strong>,{' '}
            <strong className="text-[#E6EDF3]">&ldquo;reports&rdquo;</strong>, or{' '}
            <strong className="text-[#E6EDF3]">&ldquo;login&rdquo;</strong>.
          </p>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={startListening}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer ${
                listening
                  ? 'bg-[#F85149] text-white'
                  : 'bg-[#2F81F7] hover:bg-[#388BFD] text-white'
              }`}
            >
              {listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              {listening ? 'Listening...' : 'Speak'}
            </button>
            <button
              type="button"
              onClick={speakHelp}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium border border-[#232933] bg-[#0B0D10] text-[#E6EDF3] hover:border-[#30363D] cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              {speaking ? 'Stop' : 'Read tips'}
            </button>
          </div>

          {transcript && (
            <p className="mt-2.5 rounded-md bg-[#0B0D10] border border-[#232933] p-2 text-[11px] font-mono text-[#8B949E]">
              {transcript}
            </p>
          )}

          <a
            href="tel:1930"
            className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-md border border-[#F85149]/35 bg-[#F85149]/10 text-[#FF7B72] text-xs font-medium py-1.5 hover:bg-[#F85149]/15"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Emergency: 1930
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open voice assistant"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#232933] bg-[#12161C] text-[#2F81F7] hover:border-[#2F81F7] shadow-lg transition-colors cursor-pointer"
      >
        <Mic className="w-5 h-5" />
      </button>
    </div>
  );
}
