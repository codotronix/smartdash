import React from 'react';
import type {
  ICardField,
  IMultiMetricCard,
  INumberFieldValue,
  ITrendFieldValue,
} from '../../types/card';
import { formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';
import { TrendBadge } from '../base/TrendBadge';

const GRID_COLS: Record<2 | 3 | 4, string> = {
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
};

export const MultiMetricCard: React.FC<IMultiMetricCard> = (props) => {
  const numberFields = props.fields.filter(
    (f): f is ICardField<'number', INumberFieldValue> => f.type === 'number',
  );
  const trendFields = props.fields.filter(
    (f): f is ICardField<'trend', ITrendFieldValue> => f.type === 'trend',
  );

  const cols = props.columns ?? (numberFields.length >= 4 ? 4 : numberFields.length === 2 ? 2 : 3);

  return (
    <BaseCard {...props}>
      <div className={`grid gap-4 ${GRID_COLS[cols]}`}>
        {numberFields.map((metric, idx) => {
          const pairedTrend =
            trendFields.find((t) => t.name === `${metric.name}Trend`) ?? trendFields[idx];
          const display =
            metric.value.formatted ??
            formatNumber(metric.value.amount, {
              prefix: metric.value.prefix,
              suffix: metric.value.suffix,
            });

          return (
            <div
              key={metric.name}
              className="flex flex-col justify-between gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/50 p-3.5"
              style={toReactStyle(metric.styles)}
            >
              <span className="text-xs font-medium text-[var(--sd-text-muted)]">
                {metric.value.label ?? metric.name}
              </span>
              <span className="text-xl font-semibold tracking-tight text-[var(--sd-text-primary)] tabular-nums sm:text-2xl">
                {display}
              </span>
              {pairedTrend && (
                <TrendBadge trend={pairedTrend.value} showComparison={false} />
              )}
            </div>
          );
        })}
      </div>
    </BaseCard>
  );
};
