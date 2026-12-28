import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SplashScreen from './components/SplashScreen.jsx';
import VoiceAssistantButton from './components/VoiceAssistantButton.jsx';
import OnboardingAuthPage from './pages/OnboardingAuthPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ResultPage from './pages/ResultPage.jsx';
import CommunityReportsPage from './pages/CommunityReportsPage.jsx';
import HelpPage from './pages/HelpPage.jsx';
import { TRANSLATIONS } from './i18n/translations.js';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('scamshield-lang');
    return saved && TRANSLATIONS[saved] ? saved : 'en';
  });
  // Always start on the Login/Intro gate on fresh page load so the flow is:
  // 1. Splash -> 2. Intro + Login -> 3. Dashboard
  const [user, setUser] = useState(null);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    localStorage.setItem('scamshield-lang', language);
    document.documentElement.lang = language;
  }, [language]);

  function handleLogout() {
    localStorage.removeItem('scamshield-user');
    setUser(null);
  }

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  if (showSplash) {
    return <SplashScreen onDone={() => setShowSplash(false)} />;
  }

  if (!user) {
    return (
      <>
        <Routes>
          <Route
            path="/signup"
            element={<OnboardingAuthPage initialMode="signup" onAuthenticated={setUser} />}
          />
          <Route
            path="*"
            element={<OnboardingAuthPage initialMode="login" onAuthenticated={setUser} />}
          />
        </Routes>
        <VoiceAssistantButton language={language} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col cyber-bg text-slate-100">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1 animate-fade-in-up">
        <Routes>
          <Route path="/" element={<HomePage language={language} t={t} />} />
          <Route path="/result" element={<ResultPage t={t} />} />
          <Route path="/reports" element={<CommunityReportsPage t={t} />} />
          <Route path="/help" element={<HelpPage t={t} />} />
          <Route
            path="/login"
            element={<OnboardingAuthPage initialMode="login" onAuthenticated={setUser} />}
          />
          <Route
            path="/signup"
            element={<OnboardingAuthPage initialMode="signup" onAuthenticated={setUser} />}
          />
        </Routes>
      </main>

      <VoiceAssistantButton language={language} />

      <footer className="border-t border-white/10 bg-black/60 py-6 text-center text-xs text-slate-400 px-4">
        {t.footerNote} <strong className="text-[#ff2e5b]">1930</strong> &middot;{' '}
        <strong className="text-[#00c8ff]">cybercrime.gov.in</strong>
      </footer>
    </div>
  );
}
