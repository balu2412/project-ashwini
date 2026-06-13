import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Sun, ShieldCheck, Sparkles, FileText, Pill, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Login = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (localStorage.getItem('ashwini-auth') === 'true') {
      navigate('/welcome', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password to continue.');
      return;
    }
    localStorage.setItem('ashwini-auth', 'true');
    navigate('/welcome');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-ashwini-bg via-ashwini-surface to-ashwini-primary/10 text-ashwini-text px-4 py-10">
      <div className="relative max-w-6xl mx-auto">
        <button
          type="button"
          onClick={toggleTheme}
          className="absolute right-0 top-0 mt-4 mr-4 inline-flex items-center justify-center rounded-full border border-ashwini-border bg-ashwini-surface p-3 text-ashwini-text transition hover:border-ashwini-primary hover:text-ashwini-primary"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-ashwini-primary/30 bg-ashwini-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ashwini-primary">
              <Sparkles size={14} /> Discover Ashwini
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-display font-bold tracking-tight text-ashwini-text sm:text-5xl">
                Sign in to Ashwini
              </h1>
              <p className="max-w-xl text-sm leading-7 text-ashwini-muted sm:text-base">
                Project Ashwini is an AI health co-pilot that explains medical reports, decodes prescriptions,
                guides anatomy learning, and gives plain-language health insights. Login once to explore the project.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-ashwini-border bg-ashwini-card p-5 shadow-card">
                <div className="flex items-center gap-3 text-ashwini-primary">
                  <ShieldCheck size={20} />
                  <span className="font-semibold">Secure, simple access</span>
                </div>
                <p className="mt-3 text-sm text-ashwini-muted">
                  Your session stays in this browser. No external authentication is required for demo use.
                </p>
              </div>
              <div className="rounded-3xl border border-ashwini-border bg-ashwini-card p-5 shadow-card">
                <div className="flex items-center gap-3 text-ashwini-secondary">
                  <FileText size={20} />
                  <span className="font-semibold">Built for health data</span>
                </div>
                <p className="mt-3 text-sm text-ashwini-muted">
                  Upload reports, prescriptions, and images. Ashwini turns them into clear, patient-friendly summaries.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[32px] border border-ashwini-border bg-ashwini-surface/90 p-8 shadow-card backdrop-blur-xl"
          >
            <h2 className="text-2xl font-bold text-ashwini-text">Welcome back</h2>
            <p className="mt-2 text-sm text-ashwini-muted">
              Enter your details to continue to the AI health co-pilot experience.
            </p>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm text-ashwini-text">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="ashwini-input mt-2"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>

              <label className="block">
                <span className="text-sm text-ashwini-text">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="ashwini-input mt-2"
                  placeholder="Enter a secure password"
                  autoComplete="current-password"
                />
              </label>
            </div>

            {error && (
              <div className="mt-4 rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn-primary mt-6 w-full justify-center"
            >
              Continue to Ashwini
            </button>

            <div className="mt-5 rounded-3xl bg-ashwini-card p-4 text-sm text-ashwini-muted border border-ashwini-border">
              Tip: use any email and password for this demo. This flow is purely client-side.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
