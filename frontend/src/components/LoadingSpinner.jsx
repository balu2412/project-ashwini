import React from 'react';

const LoadingSpinner = ({ message = 'Analyzing with AI...', size = 'md' }) => {
  const sizeMap = { sm: 24, md: 40, lg: 56 };
  const s = sizeMap[size] || 40;

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      {/* Pulsing heartbeat icon */}
      <div className="relative" style={{ width: s, height: s }}>
        <svg viewBox="0 0 40 40" className="animate-spin" style={{ width: s, height: s }}>
          <circle
            cx="20" cy="20" r="16"
            fill="none" stroke="#1B3A5C" strokeWidth="3"
          />
          <circle
            cx="20" cy="20" r="16"
            fill="none" stroke="#00C9A7" strokeWidth="3"
            strokeDasharray="60 40"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-ashwini-primary rounded-full animate-pulse" />
        </div>
      </div>
      <div className="text-center">
        <p className="text-ashwini-text font-medium">{message}</p>
        <p className="text-ashwini-subtle text-sm mt-1">This may take a few seconds</p>
      </div>
    </div>
  );
};

export const SkeletonCard = ({ lines = 3 }) => (
  <div className="ashwini-card space-y-3 animate-pulse-slow">
    {Array.from({ length: lines }).map((_, i) => (
      <div key={i} className={`skeleton h-4 ${i === 0 ? 'w-3/4' : i % 2 === 0 ? 'w-full' : 'w-5/6'}`} />
    ))}
  </div>
);

export default LoadingSpinner;
