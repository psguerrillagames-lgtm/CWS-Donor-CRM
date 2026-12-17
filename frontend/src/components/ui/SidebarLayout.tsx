import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { LiquidCursor } from './LiquidCursor';
import { cn } from '@/lib/utils';

interface SidebarLayoutProps {
  badgeLabel: string;
  onSettingsClick?: () => void;
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/donors/individual', label: 'Individual Donors', icon: 'person', end: false },
  { to: '/donors/institutional', label: 'Institutional Donors', icon: 'apartment', end: false },
  { to: '/ai-assistant', label: 'AI Assistant', icon: 'smart_toy', end: false },
];

export function SidebarLayout({ badgeLabel, onSettingsClick, children }: SidebarLayoutProps) {
  return (
    <>
      <LiquidCursor />
      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        {/* Fixed 240px Glass Sidebar */}
        <aside className="w-full lg:w-[240px] lg:fixed lg:inset-y-0 lg:left-0 shrink-0 glass-panel border-b lg:border-b-0 lg:border-r border-white/20 flex flex-col justify-between z-30">
          <div>
            <div className="px-gutter-md py-gutter-lg border-b border-white/15 flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded bg-champagne-gold/20 border border-champagne-gold/50 text-champagne-gold flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3C7.5 3 4 6.8 4 11.5C4 16.5 8 20.5 12 21C16 20.5 20 16.5 20 11.5C20 6.8 16.5 3 12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M12 7V17M12 11L15.5 8.5M12 13.5L8.5 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="font-title text-label-lg font-light tracking-widest uppercase text-dark-on-surface">
                  CWS CRM
                </p>
                <p className="font-body text-label-sm font-light text-dark-on-surface-variant">
                  Centre for Wildlife Studies
                </p>
              </div>
            </div>

            <nav
              aria-label="Primary Navigation"
              className="p-gutter-sm flex flex-row lg:flex-col gap-gutter-xs overflow-x-auto"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  data-magnetic
                  className={({ isActive }) =>
                    cn(
                      'liquid-btn flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded font-label text-label-lg font-light tracking-wide whitespace-nowrap',
                      isActive
                        ? 'bg-white/15 border border-champagne-gold/50 text-dark-on-surface shadow-[0_0_20px_rgba(212,175,55,0.22)]'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-white/10'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={cn(
                          'material-symbols-outlined text-[18px]',
                          isActive && 'text-champagne-gold'
                        )}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}

              <button
                type="button"
                data-magnetic
                onClick={onSettingsClick}
                className="liquid-btn flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-white/10 font-label text-label-lg font-light tracking-wide whitespace-nowrap text-left"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  settings
                </span>
                <span>Settings</span>
              </button>
            </nav>
          </div>

          <div className="hidden lg:flex flex-col gap-gutter-sm p-gutter-md border-t border-white/15">
            <span className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded-full bg-champagne-gold/15 border border-champagne-gold/40 text-champagne-gold font-mono text-mono-sm uppercase tracking-widest">
              {badgeLabel}
            </span>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/25 flex items-center justify-center font-label text-label-md text-champagne-gold">
                AR
              </div>
              <div className="min-w-0">
                <p className="font-label text-label-md font-normal text-dark-on-surface">
                  Ananya Rao
                </p>
                <p className="font-body text-label-sm font-light text-dark-on-surface-variant">
                  Stewardship Lead
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 lg:ml-[240px] flex flex-col min-w-0">{children}</div>
      </div>
    </>
  );
}
