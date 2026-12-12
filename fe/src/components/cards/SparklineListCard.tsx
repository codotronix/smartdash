import React from 'react';
import type { ICardField, IRankedListFieldValue, ISparklineListCard } from '../../types/card';
import { TONE_CLASSES, findField, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';
import { MiniSparkline } from '../base/MiniSparkline';

export const SparklineListCard: React.FC<ISparklineListCard> = (props) => {
  const listField = findField<ICardField<'ranked-list', IRankedListFieldValue>>(
    props.fields,
    'ranked-list',
  );

  if (!listField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { items, valueHeader } = listField.value;

  return (
    <BaseCard {...props}>
      <div className="divide-y divide-[var(--sd-border)]" style={toReactStyle(listField.styles)}>
        {valueHeader && (
          <div className="flex items-center justify-between pb-2 text-[11px] font-medium uppercase tracking-wider text-[var(--sd-text-muted)]">
            <span>Item</span>
            <span>{valueHeader}</span>
          </div>
        )}

        {items.map((item) => {
          const tone = item.tone ?? 'neutral';
          const toneClass = TONE_CLASSES[tone];
          const sparkColor =
            tone === 'positive'
              ? 'var(--sd-positive)'
              : tone === 'negative'
                ? 'var(--sd-negative)'
                : 'var(--sd-accent)';

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 py-2.5 first:pt-1 last:pb-0"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[var(--sd-text-primary)]">
                  {item.label}
                </p>
                {item.sublabel && (
                  <p className="truncate text-xs text-[var(--sd-text-muted)]">
                    {item.sublabel}
                  </p>
                )}
              </div>

              <div className="w-20 shrink-0 sm:w-24">
                <MiniSparkline
                  points={item.points}
                  color={sparkColor}
                  showArea={false}
                  height={28}
                />
              </div>

              <div className="shrink-0 text-right tabular-nums">
                <p className="text-sm font-semibold text-[var(--sd-text-primary)]">
                  {item.value}
                </p>
                {item.delta && (
                  <p className={`text-[11px] font-medium ${toneClass.text}`}>
                    {item.delta}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </BaseCard>
  );
};
