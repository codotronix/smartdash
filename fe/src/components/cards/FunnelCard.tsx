import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { ICardField, IFunnelCard, IFunnelFieldValue } from '../../types/card';
import { findField, formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

export const FunnelCard: React.FC<IFunnelCard> = (props) => {
  const funnelField = findField<ICardField<'funnel', IFunnelFieldValue>>(props.fields, 'funnel');

  if (!funnelField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { steps } = funnelField.value;
  const maxCount = steps[0]?.count || 1;

  return (
    <BaseCard {...props}>
      <div className="space-y-3" style={toReactStyle(funnelField.styles)}>
        {steps.map((step, idx) => {
          const widthPct = Math.max(8, (step.count / maxCount) * 100);
          const convStart =
            step.conversionFromStart ?? Number(((step.count / maxCount) * 100).toFixed(1));
          const prevCount = idx > 0 ? steps[idx - 1].count : step.count;
          const convPrev =
            step.conversionFromPrevious ??
            (prevCount > 0 ? Number(((step.count / prevCount) * 100).toFixed(1)) : 0);

          return (
            <div key={step.id} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[var(--sd-bg-subtle)] text-[11px] font-semibold text-[var(--sd-text-secondary)] tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="font-medium text-[var(--sd-text-primary)]">{step.label}</span>
                </div>

                <div className="flex items-center gap-2 tabular-nums">
                  <span className="font-semibold text-[var(--sd-text-primary)]">
                    {step.formattedCount ?? formatNumber(step.count)}
                  </span>
                  <span className="rounded bg-[var(--sd-bg-subtle)] px-1.5 py-0.5 text-[11px] text-[var(--sd-text-secondary)]">
                    {convStart}% total
                  </span>
                  {idx > 0 && (
                    <span className="inline-flex items-center gap-0.5 text-[11px] text-[var(--sd-text-muted)]">
                      <ArrowRight className="h-3 w-3" />
                      {convPrev}% step
                    </span>
                  )}
                </div>
              </div>

              <div className="h-6 w-full overflow-hidden rounded-md bg-[var(--sd-bg-subtle)]">
                <div
                  className="h-full rounded-md bg-[var(--sd-accent)] transition-all duration-300"
                  style={{
                    width: `${widthPct}%`,
                    opacity: Math.max(0.45, 1 - idx * 0.12),
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </BaseCard>
  );
};
