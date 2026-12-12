import React from 'react';
import type {
  ICardField,
  IComparisonMetricCard,
  INumberFieldValue,
  ITrendFieldValue,
} from '../../types/card';
import { findField, formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';
import { TrendBadge } from '../base/TrendBadge';

export const ComparisonMetricCard: React.FC<IComparisonMetricCard> = (props) => {
  const numberFields = props.fields.filter(
    (f): f is ICardField<'number', INumberFieldValue> => f.type === 'number',
  );
  const currentField = numberFields[0];
  const previousField = numberFields[1];
  const trendField = findField<ICardField<'trend', ITrendFieldValue>>(props.fields, 'trend');
  const noteField = findField<ICardField<'text', string>>(props.fields, 'text');

  const formatMetric = (field?: ICardField<'number', INumberFieldValue>) => {
    if (!field) return '—';
    return (
      field.value.formatted ??
      formatNumber(field.value.amount, {
        prefix: field.value.prefix,
        suffix: field.value.suffix,
      })
    );
  };

  return (
    <BaseCard {...props}>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 divide-x divide-[var(--sd-border)] rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/40">
          <div className="p-3.5" style={toReactStyle(currentField?.styles)}>
            <span className="text-xs font-medium text-[var(--sd-text-muted)]">
              {currentField?.value.label ?? 'Current Period'}
            </span>
            <div className="mt-1 text-xl font-semibold text-[var(--sd-text-primary)] tabular-nums sm:text-2xl">
              {formatMetric(currentField)}
            </div>
          </div>

          <div className="p-3.5" style={toReactStyle(previousField?.styles)}>
            <span className="text-xs font-medium text-[var(--sd-text-muted)]">
              {previousField?.value.label ?? 'Previous Period'}
            </span>
            <div className="mt-1 text-xl font-semibold text-[var(--sd-text-secondary)] tabular-nums sm:text-2xl">
              {formatMetric(previousField)}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {trendField && <TrendBadge trend={trendField.value} styles={trendField.styles} />}
          {noteField && (
            <span className="text-xs text-[var(--sd-text-muted)]" style={toReactStyle(noteField.styles)}>
              {noteField.value}
            </span>
          )}
        </div>
      </div>
    </BaseCard>
  );
};
