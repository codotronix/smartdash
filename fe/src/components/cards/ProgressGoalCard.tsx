import React from 'react';
import type { ICardField, IProgressFieldValue, IProgressGoalCard } from '../../types/card';
import { TONE_CLASSES, findField, formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

export const ProgressGoalCard: React.FC<IProgressGoalCard> = (props) => {
  const progressField = findField<ICardField<'progress', IProgressFieldValue>>(
    props.fields,
    'progress',
  );
  const noteField = findField<ICardField<'text', string>>(props.fields, 'text');

  if (!progressField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { current, target, unit, formattedCurrent, formattedTarget, statusLabel, tone = 'info' } =
    progressField.value;
  const pct = target > 0 ? Math.min(100, Math.max(0, (current / target) * 100)) : 0;
  const toneClass = TONE_CLASSES[tone];

  const barColor =
    tone === 'positive'
      ? 'bg-[var(--sd-positive)]'
      : tone === 'warning'
        ? 'bg-[var(--sd-warning)]'
        : tone === 'negative'
          ? 'bg-[var(--sd-negative)]'
          : 'bg-[var(--sd-accent)]';

  return (
    <BaseCard {...props}>
      <div className="flex flex-col gap-3" style={toReactStyle(progressField.styles)}>
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-2xl font-semibold text-[var(--sd-text-primary)]">
              {formattedCurrent ?? formatNumber(current)}
            </span>
            <span className="text-xs text-[var(--sd-text-muted)]">
              / {formattedTarget ?? formatNumber(target)} {unit ?? ''}
            </span>
          </div>
          <span className="text-sm font-semibold text-[var(--sd-text-primary)] tabular-nums">
            {pct.toFixed(1)}%
          </span>
        </div>

        <div
          className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--sd-bg-subtle)]"
          role="progressbar"
          aria-label={props.title}
          aria-valuenow={Math.round(pct)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {statusLabel && (
            <span className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-medium ${toneClass.bg} ${toneClass.text}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${toneClass.dot}`} />
              {statusLabel}
            </span>
          )}
          {noteField && (
            <span className="text-[var(--sd-text-muted)]" style={toReactStyle(noteField.styles)}>
              {noteField.value}
            </span>
          )}
        </div>
      </div>
    </BaseCard>
  );
};
