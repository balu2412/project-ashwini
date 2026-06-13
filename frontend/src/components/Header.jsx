import React from 'react';
import { useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, Bell } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const PAGE_TITLES = {
  '/dashboard':    { title: 'Dashboard',          subtitle: 'Your health overview' },
  '/report':       { title: 'Report Analyzer',    subtitle: 'AI-powered medical report analysis' },
  '/prescription': { title: 'Prescription Analyzer', subtitle: 'Decode and understand your prescriptions' },
  '/anatomy':      { title: 'Anatomy Learning',   subtitle: 'Interactive human body explorer' },
  '/assistant':    { title: 'AI Health Assistant', subtitle: 'Ask Ashwini anything about your health' },
  '/history':      { title: 'Analysis History',   subtitle: 'Review your past analyses' },
};

// Animated ECG line component
const EcgLine = () => (
  <svg
    viewBox="0 0 300 40"
    className="w-48 h-8 opacity-60"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <polyline
      points="0,20 30,20 40,20 50,5 60,35 70,5 80,20 120,20 130,10 140,20 300,20"
      fill="none"
      stroke="#00C9A7"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="400"
      className="ecg-line"
    />
  </svg>
);

const Header = ({ onMenuToggle }) => {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const page = PAGE_TITLES[pathname] || PAGE_TITLES['/dashboard'];

  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between
                 px-6 bg-ashwini-surface/80 backdrop-blur-md border-b border-ashwini-border"
      style={{ height: 'var(--header-height)' }}
    >
      {/* Left — menu + title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg text-ashwini-muted hover:text-ashwini-text
                     hover:bg-ashwini-card transition-colors md:hidden"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="font-display font-bold text-ashwini-text text-lg leading-tight">
            {page.title}
          </h1>
          <p className="text-xs text-ashwini-subtle hidden sm:block">{page.subtitle}</p>
        </div>
      </div>

      {/* Center — ECG animation */}
      <div className="hidden lg:block">
        <EcgLine />
      </div>

      {/* Right — controls */}
      <div className="flex items-center gap-2">
        <button
          className="p-2 rounded-lg text-ashwini-muted hover:text-ashwini-text
                     hover:bg-ashwini-card transition-colors relative"
          title="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-ashwini-primary rounded-full" />
        </button>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-ashwini-muted hover:text-ashwini-text
                     hover:bg-ashwini-card transition-colors"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* User avatar */}
        <div className="w-8 h-8 rounded-full bg-ashwini-primary/20 border border-ashwini-primary/30
                        flex items-center justify-center ml-1 cursor-pointer">
          <span className="text-ashwini-primary text-xs font-bold">U</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
