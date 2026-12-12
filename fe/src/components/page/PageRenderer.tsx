import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { IComponent, IPage } from '../../types/page';
import { resolveLayoutForWidth } from '../../utils/pageLayout';
import {
  type BatchedDataFetcher,
  batchResolvePageData,
  buildBatchedRequests,
} from '../../utils/batchDataResolver';
import { PageRowRenderer } from './PageRowRenderer';

export interface PageRendererProps {
  page: IPage;
  /**
   * Optional fixed viewport width (in px) for testing responsive compositions in Storybook.
   * When omitted, automatically measures the container width via ResizeObserver.
   */
  forcedWidthPx?: number;
  /**
   * Optional custom batched fetcher (defaults to synthetic/default values).
   */
  fetcher?: BatchedDataFetcher;
  /**
   * Shows a subtle bar displaying active viewport range, layout ID, and batched API count.
   */
  showDebugMeta?: boolean;
}

export const PageRenderer: React.FC<PageRendererProps> = ({
  page,
  forcedWidthPx,
  fetcher,
  showDebugMeta = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [measuredWidth, setMeasuredWidth] = useState<number>(forcedWidthPx ?? 1280);
  const [resolvedComponents, setResolvedComponents] = useState<Record<string, IComponent>>(
    page.components,
  );
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    if (forcedWidthPx !== undefined) {
      setMeasuredWidth(forcedWidthPx);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = el.getBoundingClientRect().width;
      if (next > 0) setMeasuredWidth(Math.round(next));
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [forcedWidthPx]);

  useEffect(() => {
    let cancelled = false;
    setResolvedComponents(page.components);

    if (!fetcher) return;

    setIsSyncing(true);
    batchResolvePageData(page, fetcher)
      .then((hydrated) => {
        if (!cancelled) setResolvedComponents(hydrated);
      })
      .finally(() => {
        if (!cancelled) setIsSyncing(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, fetcher]);

  const activeWidth = forcedWidthPx ?? measuredWidth;
  const { rangeKey, layout } = useMemo(
    () => resolveLayoutForWidth(page, activeWidth),
    [page, activeWidth],
  );
  const batchedPlan = useMemo(() => buildBatchedRequests(page), [page]);

  return (
    <div ref={containerRef} className="w-full space-y-6">
      <header className="flex flex-col justify-between gap-3 border-b border-[var(--sd-border)] pb-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-[var(--sd-text-primary)] sm:text-2xl">
              {page.title}
            </h1>
            {page.badge && (
              <span className="rounded-md bg-[var(--sd-accent-soft)] px-2 py-0.5 text-xs font-medium text-[var(--sd-accent)]">
                {page.badge}
              </span>
            )}
          </div>
          {page.subtitle && (
            <p className="mt-1 text-xs text-[var(--sd-text-secondary)] sm:text-sm">
              {page.subtitle}
            </p>
          )}
        </div>

        {showDebugMeta && (
          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--sd-text-muted)] tabular-nums">
            <span className="rounded border border-[var(--sd-border)] bg-[var(--sd-bg-card)] px-2 py-0.5">
              Width: {activeWidth}px ({rangeKey})
            </span>
            <span className="rounded border border-[var(--sd-border)] bg-[var(--sd-bg-card)] px-2 py-0.5">
              Layout: {layout?.id ?? 'none'}
            </span>
            <span className="rounded border border-[var(--sd-border)] bg-[var(--sd-bg-card)] px-2 py-0.5">
              Batched APIs: {batchedPlan.length}
              {isSyncing ? ' (syncing...)' : ''}
            </span>
          </div>
        )}
      </header>

      {layout ? (
        <div className="space-y-6">
          {layout.rowIds.map((rowId) => {
            const row = page.rows[rowId];
            if (!row) return null;
            return <PageRowRenderer key={rowId} row={row} components={resolvedComponents} />;
          })}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-[var(--sd-border)] p-8 text-center text-sm text-[var(--sd-text-muted)]">
          No layout configured for viewport {activeWidth}px.
        </div>
      )}
    </div>
  );
};
