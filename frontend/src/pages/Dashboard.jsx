import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Pill, User2, MessageCircleHeart, TrendingUp,
  Clock, AlertTriangle, CheckCircle2, ArrowRight, HeartPulse,
} from 'lucide-react';
import { getHistory } from '../utils/api';

const StatCard = ({ title, value, sub, icon: Icon, color, href }) => (
  <Link to={href} className="ashwini-card hover:border-ashwini-primary/40 transition-colors group block">
    <div className="flex items-start justify-between mb-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={20} />
      </div>
      <ArrowRight size={14} className="text-ashwini-subtle group-hover:text-ashwini-primary transition-colors" />
    </div>
    <p className="text-2xl font-display font-bold text-ashwini-text">{value}</p>
    <p className="text-sm text-ashwini-muted mt-0.5">{title}</p>
    {sub && <p className="text-xs text-ashwini-subtle mt-1">{sub}</p>}
  </Link>
);

const QuickAction = ({ to, icon: Icon, label, desc, accent }) => (
  <Link
    to={to}
    className="flex items-center gap-4 p-4 rounded-xl border border-ashwini-border
               hover:border-ashwini-primary/40 hover:bg-ashwini-card transition-all group"
  >
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${accent}`}>
      <Icon size={18} />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-ashwini-text">{label}</p>
      <p className="text-xs text-ashwini-subtle truncate">{desc}</p>
    </div>
    <ArrowRight size={14} className="text-ashwini-subtle group-hover:text-ashwini-primary shrink-0 transition-colors" />
  </Link>
);

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, reports: 0, prescriptions: 0, highRisk: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    getHistory({ limit: 5 })
      .then(({ data, pagination }) => {
        setRecent(data || []);
        const reports = data.filter((d) => d.analysisType === 'report').length;
        const highRisk = data.filter((d) => d.criticality === 'High').length;
        setStats({
          total: pagination?.total || data.length,
          reports,
          prescriptions: (pagination?.total || data.length) - reports,
          highRisk,
        });
      })
      .catch(() => {});
  }, []);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero banner */}
      <div className="rounded-2xl bg-gradient-to-r from-ashwini-primary/10 via-ashwini-secondary/10
                      to-ashwini-surface border border-ashwini-primary/20 p-6 flex items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-ashwini-primary/15 border border-ashwini-primary/30
                        flex items-center justify-center shrink-0 shadow-glow-primary">
          <HeartPulse size={28} className="text-ashwini-primary" />
        </div>
        <div>
          <h2 className="font-display font-bold text-xl text-ashwini-text">
            Welcome to Project Ashwini
          </h2>
          <p className="text-ashwini-muted text-sm mt-1 max-w-xl">
            Your AI-powered health co-pilot. Upload reports, analyze prescriptions,
            explore anatomy, and get plain-language explanations — always with a reminder to
            consult your doctor.
          </p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Analyses" value={stats.total}
          sub="All time" icon={TrendingUp}
          color="bg-ashwini-primary/10 text-ashwini-primary"
          href="/history"
        />
        <StatCard
          title="Reports Analyzed" value={stats.reports}
          sub="Lab, ECG, Imaging…" icon={FileText}
          color="bg-ashwini-secondary/10 text-ashwini-secondary"
          href="/report"
        />
        <StatCard
          title="Prescriptions" value={stats.prescriptions}
          sub="Decoded" icon={Pill}
          color="bg-purple-500/10 text-purple-400"
          href="/prescription"
        />
        <StatCard
          title="High-Risk Flags" value={stats.highRisk}
          sub="Needs attention" icon={AlertTriangle}
          color="bg-red-500/10 text-red-400"
          href="/history"
        />
      </div>

      {/* Quick actions + recent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick actions */}
        <div className="space-y-3">
          <p className="section-label">Quick Actions</p>
          <div className="space-y-2">
            <QuickAction
              to="/report"
              icon={FileText}
              label="Analyze Medical Report"
              desc="Lab reports, ECG, kidney scans, imaging"
              accent="bg-ashwini-primary/10 text-ashwini-primary"
            />
            <QuickAction
              to="/prescription"
              icon={Pill}
              label="Decode a Prescription"
              desc="Medicines, dosages, side effects & alternatives"
              accent="bg-ashwini-secondary/10 text-ashwini-secondary"
            />
            <QuickAction
              to="/anatomy"
              icon={User2}
              label="Explore Human Anatomy"
              desc="Click organs to learn about tests & diseases"
              accent="bg-purple-500/10 text-purple-400"
            />
            <QuickAction
              to="/assistant"
              icon={MessageCircleHeart}
              label="Ask AI Health Assistant"
              desc="Health questions answered in plain language"
              accent="bg-emerald-500/10 text-emerald-400"
            />
          </div>
        </div>

        {/* Recent analyses */}
        <div>
          <p className="section-label">Recent Analyses</p>
          {recent.length === 0 ? (
            <div className="ashwini-card flex flex-col items-center justify-center py-10 gap-3">
              <Clock size={32} className="text-ashwini-subtle" />
              <p className="text-ashwini-muted text-sm">No analyses yet</p>
              <Link to="/report" className="btn-primary text-sm py-2">
                Analyze your first report
              </Link>
            </div>
          ) : (
            <div className="space-y-2">
              {recent.map((item) => (
                <div key={item._id}
                  className="flex items-center gap-3 p-3 rounded-xl border border-ashwini-border
                             bg-ashwini-surface hover:border-ashwini-primary/30 transition-colors">
                  <div className={`w-2 h-2 rounded-full shrink-0 ${
                    item.criticality === 'High' ? 'bg-red-400' :
                    item.criticality === 'Medium' ? 'bg-amber-400' : 'bg-emerald-400'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-ashwini-text font-medium truncate">{item.filename}</p>
                    <p className="text-xs text-ashwini-subtle">
                      {item.analysisType === 'report' ? item.reportType : 'Prescription'} ·{' '}
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {item.criticality === 'High' ? (
                    <AlertTriangle size={14} className="text-red-400 shrink-0" />
                  ) : (
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                  )}
                </div>
              ))}
              <Link to="/history" className="flex items-center gap-2 text-sm text-ashwini-primary
                                            hover:text-ashwini-primary-dark transition-colors mt-2 px-1">
                View all history <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="ashwini-card border-l-4 border-l-amber-500">
        <p className="text-xs text-ashwini-muted leading-relaxed">
          <span className="font-semibold text-amber-400">⚠️ Medical Disclaimer:</span>{' '}
          Project Ashwini is an AI-powered educational tool. All analyses are for informational
          purposes only and do not constitute medical advice. Always consult a qualified
          healthcare professional for diagnosis, treatment, and medical decisions.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
