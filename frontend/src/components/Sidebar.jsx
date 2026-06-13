import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Pill, User2, MessageCircleHeart,
  History, ChevronLeft, ChevronRight, HeartPulse,
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/dashboard',    label: 'Dashboard',      icon: LayoutDashboard },
  { path: '/report',       label: 'Report Analyzer', icon: FileText },
  { path: '/prescription', label: 'Prescriptions',   icon: Pill },
  { path: '/anatomy',      label: 'Anatomy',         icon: User2 },
  { path: '/assistant',    label: 'AI Assistant',    icon: MessageCircleHeart },
  { path: '/history',      label: 'History',         icon: History },
];

const Sidebar = ({ isOpen, onToggle }) => {
  return (
    <aside
      className="fixed left-0 top-0 h-full z-50 flex flex-col
                 bg-ashwini-surface border-r border-ashwini-border
                 transition-all duration-300 overflow-hidden"
      style={{ width: isOpen ? 'var(--sidebar-width)' : 'var(--sidebar-collapsed)' }}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-ashwini-border shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="shrink-0 w-9 h-9 rounded-xl bg-ashwini-primary/10 border border-ashwini-primary/30
                          flex items-center justify-center shadow-glow-primary">
            <HeartPulse size={20} className="text-ashwini-primary" />
          </div>
          {isOpen && (
            <div className="min-w-0 overflow-hidden">
              <p className="font-display font-bold text-ashwini-text text-sm leading-tight truncate">
                Ashwini
              </p>
              <p className="text-ashwini-subtle text-[10px] font-mono truncate">
                AI Health Co-Pilot
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto overflow-x-hidden">
        {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
               group relative ${isActive
                 ? 'bg-ashwini-primary/10 text-ashwini-primary border border-ashwini-primary/20'
                 : 'text-ashwini-muted hover:bg-ashwini-card hover:text-ashwini-text'
               }`
            }
            title={!isOpen ? label : undefined}
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={20}
                  className={`shrink-0 transition-colors ${isActive ? 'text-ashwini-primary' : ''}`}
                />
                {isOpen && (
                  <span className="text-sm font-medium truncate">{label}</span>
                )}
                {isActive && isOpen && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-ashwini-primary" />
                )}
                {/* Tooltip when collapsed */}
                {!isOpen && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-ashwini-card border
                                  border-ashwini-border rounded-md text-xs text-ashwini-text
                                  whitespace-nowrap opacity-0 group-hover:opacity-100
                                  pointer-events-none transition-opacity z-50">
                    {label}
                  </div>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="px-2 pb-4 shrink-0">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg
                     text-ashwini-subtle hover:text-ashwini-text hover:bg-ashwini-card
                     transition-colors duration-200 text-sm"
          title={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {isOpen ? (
            <><ChevronLeft size={16} /><span className="text-xs">Collapse</span></>
          ) : (
            <ChevronRight size={16} />
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
