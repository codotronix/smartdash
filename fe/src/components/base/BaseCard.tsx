import React, { useState } from 'react';
import { AlertCircle, ChevronDown, ChevronUp, Inbox } from 'lucide-react';
import type { IBaseCard } from '../../types/card';
import { toReactStyle } from '../../utils/styles';

export interface BaseCardProps extends Omit<IBaseCard, 'fields'> {
  fields?: IBaseCard['fields'];
  headerExtra?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export const BaseCard: React.FC<BaseCardProps> = ({
  id,
  title,
  subtitle,
  badge,
  isCollapsible,
  defaultCollapsed = false,
  isLoading = false,
  error,
  emptyMessage,
  styles,
  fields,
  headerExtra,
  children,
  className = '',
}) => {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  const isEmpty = !isLoading && !error && (!fields || fields.length === 0) && !children;

  return (
    <section
      id={id}
      style={toReactStyle(styles)}
      className={`rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-card)] shadow-[var(--sd-shadow-card)] transition-colors ${className}`}
    >
      <header className="flex items-start justify-between gap-3 px-4 pt-4 pb-3 sm:px-5 sm:pt-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-sm font-semibold tracking-tight text-[var(--sd-text-primary)] sm:text-[15px]">
              {title}
            </h2>
            {badge && (
              <span className="inline-flex items-center rounded-md bg-[var(--sd-bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--sd-text-secondary)]">
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="mt-0.5 truncate text-xs text-[var(--sd-text-muted)]">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {headerExtra}
          {isCollapsible && (
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-expanded={!collapsed}
              aria-label={collapsed ? `Expand ${title}` : `Collapse ${title}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-transparent text-[var(--sd-text-muted)] transition-colors hover:border-[var(--sd-border)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sd-accent)]"
            >
              {collapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </button>
          )}
        </div>
      </header>

      {!collapsed && (
        <div className="px-4 pb-4 sm:px-5 sm:pb-5">
          {isLoading ? (
            <div className="space-y-3 py-2" role="status" aria-busy="true" aria-label="Loading card data">
              <div className="h-7 w-2/5 animate-pulse rounded-md bg-[var(--sd-bg-subtle)]" />
              <div className="h-24 w-full animate-pulse rounded-lg bg-[var(--sd-bg-subtle)]" />
            </div>
          ) : error ? (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-[var(--sd-negative-soft)] bg-[var(--sd-negative-soft)] p-3 text-xs text-[var(--sd-negative)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-medium">Unable to load metric</p>
                <p className="mt-0.5 opacity-90">{error}</p>
              </div>
            </div>
          ) : isEmpty ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-[var(--sd-border)] py-8 text-center">
              <Inbox className="h-6 w-6 text-[var(--sd-text-muted)]" />
              <p className="mt-2 text-xs font-medium text-[var(--sd-text-secondary)]">
                {emptyMessage ?? 'No data available for the selected range'}
              </p>
            </div>
          ) : (
            children
          )}
        </div>
      )}
    </section>
  );
};
