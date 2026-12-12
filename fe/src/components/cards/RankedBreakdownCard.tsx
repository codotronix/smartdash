import React from 'react';
import type {
  ICardField,
  IRankedBreakdownCard,
  IRankedBreakdownFieldValue,
} from '../../types/card';
import { CHART_COLORS, findField, formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

export const RankedBreakdownCard: React.FC<IRankedBreakdownCard> = (props) => {
  const listField = findField<ICardField<'ranked-list', IRankedBreakdownFieldValue>>(
    props.fields,
    'ranked-list',
  );

  if (!listField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { items, totalLabel } = listField.value;

  return (
    <BaseCard {...props}>
      <div className="space-y-3" style={toReactStyle(listField.styles)}>
        {items.map((item, idx) => {
          const barColor = item.color ?? CHART_COLORS[idx % CHART_COLORS.length];
          const clampedPct = Math.min(100, Math.max(0, item.percentage));
          return (
            <div key={item.id} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate font-medium text-[var(--sd-text-primary)]">
                  {item.label}
                </span>
                <span className="shrink-0 text-[var(--sd-text-secondary)] tabular-nums">
                  <strong className="font-semibold text-[var(--sd-text-primary)]">
                    {item.formattedCount ?? formatNumber(item.count)}
                  </strong>{' '}
                  <span className="text-[var(--sd-text-muted)]">({clampedPct.toFixed(1)}%)</span>
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--sd-bg-subtle)]">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${clampedPct}%`, backgroundColor: barColor }}
                />
              </div>
            </div>
          );
        })}

        {totalLabel && (
          <p className="pt-1 text-right text-[11px] text-[var(--sd-text-muted)]">
            {totalLabel}
          </p>
        )}
      </div>
    </BaseCard>
  );
};
