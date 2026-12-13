import React from 'react';
import type { IFooter, INavItem, NavCallbackFn } from '../../types/global';

export interface AppFooterProps {
  footer: IFooter;
  callbacks?: Record<string, NavCallbackFn>;
}

export const AppFooter: React.FC<AppFooterProps> = ({ footer, callbacks }) => {
  const renderLink = (item: INavItem) => {
    if (item.type === 'link' && typeof item.value === 'string') {
      return (
        <a
          key={item.id}
          href={item.value}
          target={item.value.startsWith('http') ? '_blank' : undefined}
          rel={item.value.startsWith('http') ? 'noreferrer' : undefined}
          className="text-xs text-[var(--sd-text-secondary)] transition-colors hover:text-[var(--sd-text-primary)]"
        >
          {item.title}
        </a>
      );
    }

    if (item.type === 'callbackFn' && typeof item.value === 'string') {
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => callbacks?.[item.value as string]?.(item.id, item.data)}
          className="text-xs text-[var(--sd-text-secondary)] transition-colors hover:text-[var(--sd-text-primary)]"
        >
          {item.title}
        </button>
      );
    }

    return null;
  };

  return (
    <footer className="border-t border-[var(--sd-border)] bg-[var(--sd-bg-card)]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-4 sm:flex-row sm:px-6">
        <p className="text-xs text-[var(--sd-text-muted)]">
          {footer.copyrightInfo ?? '© 2026 SmartDash Analytics'}
        </p>
        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-4">
          {footer.links.map(renderLink)}
        </nav>
      </div>
    </footer>
  );
};
