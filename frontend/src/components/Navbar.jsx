import { Link, NavLink } from 'react-router-dom';
import { ShieldCheck, LogOut } from 'lucide-react';
import { LANGUAGES } from '../i18n/translations.js';

export default function Navbar({ language, onLanguageChange, t, user, onLogout }) {
  const linkClass = ({ isActive }) =>
    `px-2.5 sm:px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#161B22] text-[#E6EDF3] border border-[#232933]'
        : 'text-[#8B949E] border border-transparent hover:text-[#E6EDF3]'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[#232933] bg-[#0B0D10]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-2">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#12161C] border border-[#232933] text-[#2F81F7]">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-[#E6EDF3] hidden sm:inline">
            ScamShield
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            {t.navCheck}
          </NavLink>
          <NavLink to="/reports" className={linkClass}>
            {t.navReports}
          </NavLink>
          <NavLink to="/help" className={linkClass}>
            {t.navHelp}
          </NavLink>

          <div className="hidden md:flex items-center rounded-md border border-[#232933] bg-[#12161C] p-0.5 ml-2">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => onLanguageChange(lang.code)}
                className={`px-2 py-0.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                  language === lang.code
                    ? 'bg-[#2F81F7] text-white'
                    : 'text-[#8B949E] hover:text-[#E6EDF3]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {user && (
            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              className="ml-1 sm:ml-2 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#232933] bg-[#12161C] text-[#8B949E] hover:text-[#E6EDF3] text-xs font-medium transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline">{user.name}</span>
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </nav>
      </div>

      {/* Responsive mobile language switcher */}
      <div className="md:hidden border-t border-[#232933] bg-[#0B0D10] px-4 py-1.5 flex items-center justify-center gap-1.5">
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            type="button"
            onClick={() => onLanguageChange(lang.code)}
            className={`px-3 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
              language === lang.code
                ? 'bg-[#2F81F7] text-white'
                : 'text-[#8B949E] border border-[#232933]'
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </header>
  );
}
