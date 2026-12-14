import React, { useState } from 'react';
import { Bot, ChevronDown, LogOut, Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { IHeader, INavItem, IUser, NavCallbackFn } from '../../types/global';

export interface AppHeaderProps {
  header: IHeader;
  user?: IUser;
  activeNavId?: string;
  callbacks?: Record<string, NavCallbackFn>;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
  onSearch?: (query: string) => void;
  onSignOut?: () => void;
  onToggleAi?: () => void;
  aiAssistantName?: string;
}

const DefaultLogo: React.FC = () => (
  <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" aria-hidden="true">
    <rect width="28" height="28" rx="7" fill="var(--sd-accent)" />
    <rect x="6" y="14" width="4" height="8" rx="1.5" fill="#ffffff" />
    <rect x="12" y="9" width="4" height="13" rx="1.5" fill="#ffffff" opacity="0.88" />
    <rect x="18" y="6" width="4" height="16" rx="1.5" fill="#ffffff" opacity="0.72" />
  </svg>
);

function hasActiveChild(items: INavItem[], activeId?: string): boolean {
  if (!activeId) return false;
  return items.some((child) =>
    child.id === activeId || (Array.isArray(child.value) && hasActiveChild(child.value, activeId)),
  );
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  header,
  user,
  activeNavId,
  callbacks,
  theme = 'light',
  onToggleTheme,
  onSearch,
  onSignOut,
  onToggleAi,
  aiAssistantName = 'Ana',
}) => {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAction = (item: INavItem) => {
    setOpenDropdownId(null);
    setMobileOpen(false);
    if (item.type === 'callbackFn' && typeof item.value === 'string') {
      callbacks?.[item.value]?.(item.id, item.data);
    }
  };

  const renderNavItem = (item: INavItem, isMobile = false) => {
    if (item.type === 'link' && typeof item.value === 'string') {
      return (
        <a
          key={item.id}
          href={item.value}
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--sd-text-secondary)] transition-colors hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]"
        >
          {item.title}
        </a>
      );
    }

    if (item.type === 'nesting' && Array.isArray(item.value)) {
      const isOpen = openDropdownId === item.id;
      const childActive = hasActiveChild(item.value, activeNavId);

      return (
        <div key={item.id} className={isMobile ? 'space-y-1' : 'relative'}>
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => setOpenDropdownId(isOpen ? null : item.id)}
            className={`inline-flex w-full items-center justify-between gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              childActive
                ? 'bg-[var(--sd-accent-soft)] text-[var(--sd-accent)]'
                : 'text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]'
            }`}
          >
            <span>{item.title}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isOpen && (
            <div
              className={
                isMobile
                  ? 'space-y-1 pl-3'
                  : 'absolute left-0 top-full z-30 mt-1.5 min-w-[210px] rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-card)] p-1.5 shadow-lg'
              }
            >
              {item.value.map((child) => {
                const isChildActive = child.id === activeNavId;
                return child.type === 'link' && typeof child.value === 'string' ? (
                  <a
                    key={child.id}
                    href={child.value}
                    onClick={() => {
                      setOpenDropdownId(null);
                      setMobileOpen(false);
                    }}
                    className="block rounded-lg px-3 py-2 text-xs font-medium text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]"
                  >
                    {child.title}
                  </a>
                ) : (
                  <button
                    key={child.id}
                    type="button"
                    onClick={() => handleAction(child)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                      isChildActive
                        ? 'bg-[var(--sd-accent-soft)] text-[var(--sd-accent)]'
                        : 'text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]'
                    }`}
                  >
                    <span>{child.title}</span>
                    {child.badge && (
                      <span className="rounded bg-[var(--sd-bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--sd-text-muted)]">
                        {child.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    const isActive = item.id === activeNavId;
    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleAction(item)}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
          isActive
            ? 'bg-[var(--sd-accent-soft)] text-[var(--sd-accent)]'
            : 'text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]'
        }`}
      >
        <span>{item.title}</span>
        {item.badge && (
          <span className="rounded bg-[var(--sd-bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--sd-text-muted)]">
            {item.badge}
          </span>
        )}
      </button>
    );
  };

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'SD';

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--sd-border)] bg-[var(--sd-bg-card)]/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2.5">
            {header.logoSVG ? (
              <span
                className="inline-flex h-7 w-7 items-center justify-center"
                dangerouslySetInnerHTML={{ __html: header.logoSVG }}
              />
            ) : (
              <DefaultLogo />
            )}
            <span className="text-sm font-semibold tracking-tight text-[var(--sd-text-primary)]">
              {header.brandTitle ?? 'SmartDash'}
            </span>
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {header.nav.map((item) => renderNavItem(item, false))}
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          {header.showSearchbar && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearch?.(searchQuery);
              }}
              className="relative hidden sm:block"
            >
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--sd-text-muted)]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  onSearch?.(e.target.value);
                }}
                placeholder="Search metrics..."
                aria-label="Search metrics"
                className="h-8 w-44 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)] pl-8 pr-3 text-xs text-[var(--sd-text-primary)] placeholder:text-[var(--sd-text-muted)] focus:border-[var(--sd-accent)] focus:outline-none lg:w-56"
              />
            </form>
          )}

          {onToggleAi && (
            <button
              type="button"
              onClick={onToggleAi}
              aria-label={`Ask ${aiAssistantName}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--sd-accent)] px-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--sd-accent-hover)]"
            >
              <Bot className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Ask {aiAssistantName}</span>
            </button>
          )}

          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-card)] text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          )}

          {user && (
            <div className="hidden items-center gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/60 py-1 pl-1.5 pr-2.5 sm:flex">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-6 w-6 rounded-full object-cover"
                />
              ) : (
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--sd-accent)] text-[10px] font-semibold text-white">
                  {initials}
                </span>
              )}
              <div className="leading-tight">
                <p className="text-[11px] font-semibold text-[var(--sd-text-primary)]">{user.name}</p>
                <p className="text-[10px] text-[var(--sd-text-muted)]">{user.role}</p>
              </div>
            </div>
          )}

          {onSignOut && (
            <button
              type="button"
              onClick={onSignOut}
              aria-label="Sign out"
              title="Sign out"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-card)] px-2.5 text-xs font-medium text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--sd-border)] text-[var(--sd-text-secondary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col gap-1 border-t border-[var(--sd-border)] bg-[var(--sd-bg-card)] p-3 md:hidden"
        >
          {header.nav.map((item) => renderNavItem(item, true))}
        </nav>
      )}
    </header>
  );
};
