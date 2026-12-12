import React, { useState } from 'react';
import { BarChart3, Building2, Package, ShoppingBag } from 'lucide-react';
import type { IPage } from '../../types/page';
import type { BatchedDataFetcher } from '../../utils/batchDataResolver';
import { PageRenderer } from './PageRenderer';

export interface DashboardShellProps {
  pages: IPage[];
  initialSlug?: string;
  fetcher?: BatchedDataFetcher;
  forcedWidthPx?: number;
  showDebugMeta?: boolean;
}

const SLUG_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'executive-overview': BarChart3,
  'store-intelligence': Building2,
  'ecommerce-funnel': ShoppingBag,
  'warehouse-inventory': Package,
};

export const DashboardShell: React.FC<DashboardShellProps> = ({
  pages,
  initialSlug,
  fetcher,
  forcedWidthPx,
  showDebugMeta = true,
}) => {
  const [activeSlug, setActiveSlug] = useState(initialSlug ?? pages[0]?.slug ?? '');
  const activePage = pages.find((p) => p.slug === activeSlug) ?? pages[0];

  if (!activePage) return null;

  return (
    <div className="flex min-h-[640px] flex-col overflow-hidden rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-canvas)] lg:flex-row">
      <aside className="flex shrink-0 flex-col border-b border-[var(--sd-border)] bg-[var(--sd-bg-card)] lg:w-64 lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between border-b border-[var(--sd-border)] px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--sd-accent)] text-xs font-bold text-white">
              SD
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-[var(--sd-text-primary)]">
                SmartDash
              </p>
              <p className="text-[11px] text-[var(--sd-text-muted)]">Aether Retail Group</p>
            </div>
          </div>
        </div>

        <nav aria-label="Dashboard pages" className="flex gap-1 overflow-x-auto p-2 lg:flex-col">
          {pages.map((page) => {
            const Icon = SLUG_ICONS[page.slug] ?? BarChart3;
            const isActive = page.slug === activePage.slug;
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => setActiveSlug(page.slug)}
                className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--sd-accent-soft)] text-[var(--sd-accent)]'
                    : 'text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{page.title}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-6">
        <PageRenderer
          page={activePage}
          fetcher={fetcher}
          forcedWidthPx={forcedWidthPx}
          showDebugMeta={showDebugMeta}
        />
      </main>
    </div>
  );
};
