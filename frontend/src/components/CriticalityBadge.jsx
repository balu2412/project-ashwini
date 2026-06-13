import React from 'react';
import { AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';

const LEVELS = {
  Low:    { cls: 'badge-low',    icon: CheckCircle2,  label: 'Low Risk' },
  Medium: { cls: 'badge-medium', icon: AlertCircle,   label: 'Medium Risk' },
  High:   { cls: 'badge-high',   icon: AlertTriangle, label: 'High Risk' },
};

const CriticalityBadge = ({ level = 'Low', size = 'md' }) => {
  const config = LEVELS[level] || LEVELS.Low;
  const Icon = config.icon;
  const iconSize = size === 'lg' ? 16 : 12;

  return (
    <span className={`${config.cls} inline-flex items-center gap-1`}>
      <Icon size={iconSize} />
      {config.label}
    </span>
  );
};

export const CriticalityCard = ({ level = 'Low', reason }) => {
  const CARD_STYLES = {
    Low:    { bg: 'bg-emerald-500/10 border-emerald-500/30', text: 'text-emerald-400', title: '✅ Low Criticality' },
    Medium: { bg: 'bg-amber-500/10 border-amber-500/30',    text: 'text-amber-400',   title: '⚠️ Medium Criticality' },
    High:   { bg: 'bg-red-500/10 border-red-500/30',        text: 'text-red-400',     title: '🚨 High Criticality — Seek Medical Attention' },
  };
  const style = CARD_STYLES[level] || CARD_STYLES.Low;

  return (
    <div className={`border rounded-xl p-4 ${style.bg}`}>
      <p className={`font-semibold ${style.text}`}>{style.title}</p>
      {reason && <p className="text-ashwini-muted text-sm mt-1">{reason}</p>}
    </div>
  );
};

export default CriticalityBadge;
