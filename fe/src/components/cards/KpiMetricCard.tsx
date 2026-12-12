import React from 'react';
import type { ICardField, IKpiMetricCard, INumberFieldValue, ISparklineFieldValue, ITrendFieldValue } from '../../types/card';
import { findField, formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';
import { MiniSparkline } from '../base/MiniSparkline';
import { TrendBadge } from '../base/TrendBadge';

export const KpiMetricCard: React.FC<IKpiMetricCard> = (props) => {
  const numberField = findField<ICardField<'number', INumberFieldValue>>(props.fields, 'number');
  const trendField = findField<ICardField<'trend', ITrendFieldValue>>(props.fields, 'trend');
  const sparklineField = findField<ICardField<'sparkline', ISparklineFieldValue>>(props.fields, 'sparkline');
  const noteField = findField<ICardField<'text', string>>(props.fields, 'text');

  const displayValue = numberField
    ? numberField.value.formatted ??
      formatNumber(numberField.value.amount, {
        prefix: numberField.value.prefix,
        suffix: numberField.value.suffix,
      })
    : '—';

  return (
    <BaseCard {...props}>
      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-3">
          <div
            className="text-2xl font-semibold tracking-tight text-[var(--sd-text-primary)] tabular-nums sm:text-3xl"
            style={toReactStyle(numberField?.styles)}
          >
            {displayValue}
          </div>
          {numberField?.value.unit && (
            <span className="text-xs font-medium text-[var(--sd-text-muted)]">
              {numberField.value.unit}
            </span>
          )}
        </div>

        {trendField && <TrendBadge trend={trendField.value} styles={trendField.styles} />}

        {sparklineField && (
          <div className="pt-1" style={toReactStyle(sparklineField.styles)}>
            <MiniSparkline
              points={sparklineField.value.points}
              color={sparklineField.value.color}
              showArea={sparklineField.value.showArea ?? true}
              height={44}
            />
          </div>
        )}

        {noteField && (
          <p
            className="text-xs text-[var(--sd-text-muted)]"
            style={toReactStyle(noteField.styles)}
          >
            {noteField.value}
          </p>
        )}
      </div>
    </BaseCard>
  );
};
