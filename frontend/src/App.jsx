import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import HomePage from './pages/HomePage.jsx';
import ResultPage from './pages/ResultPage.jsx';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('scamshield-theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('scamshield-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('scamshield-theme', 'light');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode((d) => !d)} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </main>
      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400 px-4">
        ScamShield never opens submitted links and never calls any message &ldquo;100% safe&rdquo;.
        Cyber fraud helpline in India: <strong>1930</strong> &middot;{' '}
        <strong>cybercrime.gov.in</strong>
      </footer>
    </div>
  );
}
