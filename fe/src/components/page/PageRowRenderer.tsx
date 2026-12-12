import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { IComponent, IPageRow } from '../../types/page';
import { parseFlexWidthRatio } from '../../utils/pageLayout';
import { CardRenderer } from './CardRenderer';

export interface PageRowRendererProps {
  row: IPageRow;
  components: Record<string, IComponent>;
}

const GAP_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'gap-3',
  md: 'gap-4',
  lg: 'gap-6',
};

export const PageRowRenderer: React.FC<PageRowRendererProps> = ({ row, components }) => {
  const [collapsed, setCollapsed] = useState(row.defaultCollapsed ?? false);
  const gapClass = GAP_CLASSES[row.gap ?? 'md'];
  const gridTemplateColumns = parseFlexWidthRatio(row.flexWidthRatio, row.componentIds.length);

  return (
    <section aria-label={row.title ?? row.id} className="space-y-3">
      {(row.title || row.subtitle || row.isCollapsible) && (
        <div className="flex items-center justify-between gap-3">
          <div>
            {row.title && (
              <h2 className="text-sm font-semibold tracking-tight text-[var(--sd-text-primary)] sm:text-base">
                {row.title}
              </h2>
            )}
            {row.subtitle && (
              <p className="text-xs text-[var(--sd-text-muted)]">{row.subtitle}</p>
            )}
          </div>
          {row.isCollapsible && (
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-expanded={!collapsed}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--sd-border)] bg-[var(--sd-bg-card)] px-2 py-1 text-xs font-medium text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)]"
            >
              {collapsed ? (
                <>
                  Show <ChevronDown className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Hide <ChevronUp className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          )}
        </div>
      )}

      {!collapsed && (
        <div className={`grid ${gapClass}`} style={{ gridTemplateColumns }}>
          {row.componentIds.map((compId) => {
            const comp = components[compId];
            if (!comp) return null;
            return (
              <div key={compId} className="min-w-0">
                <CardRenderer component={comp} />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
