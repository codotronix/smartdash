import React from 'react';
import type {
  IActivityFeedCard,
  IActivityFeedFieldValue,
  ICardField,
} from '../../types/card';
import { TONE_CLASSES, findField, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

export const ActivityFeedCard: React.FC<IActivityFeedCard> = (props) => {
  const feedField = findField<ICardField<'activity-feed', IActivityFeedFieldValue>>(
    props.fields,
    'activity-feed',
  );

  if (!feedField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { events } = feedField.value;

  return (
    <BaseCard {...props}>
      <ol className="relative space-y-4 border-l border-[var(--sd-border)] pl-4" style={toReactStyle(feedField.styles)}>
        {events.map((evt) => {
          const tone = TONE_CLASSES[evt.tone ?? 'info'];
          return (
            <li key={evt.id} className="relative">
              <span
                className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-[var(--sd-bg-card)] ${tone.dot}`}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-xs text-[var(--sd-text-primary)]">
                  <span className="font-semibold">{evt.actor}</span>{' '}
                  <span className="text-[var(--sd-text-secondary)]">{evt.action}</span>
                  {evt.target && (
                    <>
                      {' '}
                      <span className="font-medium text-[var(--sd-text-primary)]">
                        {evt.target}
                      </span>
                    </>
                  )}
                </p>
                <time className="shrink-0 text-[11px] text-[var(--sd-text-muted)] tabular-nums">
                  {evt.timestamp}
                </time>
              </div>
            </li>
          );
        })}
      </ol>
    </BaseCard>
  );
};
