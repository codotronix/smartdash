import React from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import type { ITrendFieldValue, SemanticTone } from '../../types/card';
import { TONE_CLASSES, toReactStyle } from '../../utils/styles';
import type { CardStyles } from '../../types/card';

export interface TrendBadgeProps {
  trend: ITrendFieldValue;
  styles?: CardStyles;
  showComparison?: boolean;
}

export const TrendBadge: React.FC<TrendBadgeProps> = ({
  trend,
  styles,
  showComparison = true,
}) => {
  const inferredTone: SemanticTone =
    trend.tone ??
    (trend.direction === 'up'
      ? 'positive'
      : trend.direction === 'down'
        ? 'negative'
        : 'neutral');

  const toneClass = TONE_CLASSES[inferredTone];
  const Icon =
    trend.direction === 'up'
      ? ArrowUpRight
      : trend.direction === 'down'
        ? ArrowDownRight
        : Minus;

  const formatted =
    trend.deltaFormatted ?? `${trend.delta > 0 ? '+' : ''}${trend.delta}%`;

  return (
    <div className="inline-flex flex-wrap items-center gap-1.5" style={toReactStyle(styles)}>
      <span
        className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums ${toneClass.bg} ${toneClass.text}`}
      >
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        {formatted}
      </span>
      {showComparison && trend.comparisonLabel && (
        <span className="text-xs text-[var(--sd-text-muted)]">
          {trend.comparisonLabel}
        </span>
      )}
    </div>
  );
};
