import React from 'react';
import type { ICardField, IRadialChartFieldValue, IRadialGaugeCard } from '../../types/card';
import { findField, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

export const RadialGaugeCard: React.FC<IRadialGaugeCard> = (props) => {
  const gaugeField = findField<ICardField<'radial-chart', IRadialChartFieldValue>>(
    props.fields,
    'radial-chart',
  );
  const noteField = findField<ICardField<'text', string>>(props.fields, 'text');

  if (!gaugeField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { value, min = 0, max = 100, unit = '%', label, thresholds } = gaugeField.value;
  const clamped = Math.min(max, Math.max(min, value));
  const ratio = max > min ? (clamped - min) / (max - min) : 0;

  let strokeColor = 'var(--sd-accent)';
  if (thresholds) {
    const { warning, critical, invert } = thresholds;
    if (invert) {
      strokeColor =
        value <= critical
          ? 'var(--sd-negative)'
          : value <= warning
            ? 'var(--sd-warning)'
            : 'var(--sd-positive)';
    } else {
      strokeColor =
        value >= critical
          ? 'var(--sd-negative)'
          : value >= warning
            ? 'var(--sd-warning)'
            : 'var(--sd-positive)';
    }
  }

  const radius = 56;
  const circumference = Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  return (
    <BaseCard {...props}>
      <div
        className="flex flex-col items-center gap-2 pt-1"
        style={toReactStyle(gaugeField.styles)}
      >
        <div className="relative h-28 w-44">
          <svg viewBox="0 0 140 82" className="h-full w-full overflow-visible">
            <path
              d="M 14 70 A 56 56 0 0 1 126 70"
              fill="none"
              stroke="var(--sd-bg-subtle)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 14 70 A 56 56 0 0 1 126 70"
              fill="none"
              stroke={strokeColor}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: 'stroke-dashoffset 400ms ease' }}
            />
          </svg>
          <div className="absolute inset-x-0 bottom-1 flex flex-col items-center text-center">
            <span className="text-2xl font-semibold text-[var(--sd-text-primary)] tabular-nums">
              {value}
              <span className="text-sm font-medium text-[var(--sd-text-muted)]">{unit}</span>
            </span>
            <span className="text-xs text-[var(--sd-text-secondary)]">{label}</span>
          </div>
        </div>

        <div className="flex w-full max-w-[176px] justify-between text-[11px] text-[var(--sd-text-muted)] tabular-nums">
          <span>
            {min}
            {unit}
          </span>
          <span>
            {max}
            {unit}
          </span>
        </div>

        {noteField && (
          <p className="mt-1 text-center text-xs text-[var(--sd-text-muted)]" style={toReactStyle(noteField.styles)}>
            {noteField.value}
          </p>
        )}
      </div>
    </BaseCard>
  );
};
