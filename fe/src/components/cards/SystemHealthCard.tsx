import React from 'react';
import type {
  ICardField,
  IHealthStatusFieldValue,
  ISystemHealthCard,
  SemanticTone,
  ServiceStatus,
} from '../../types/card';
import { TONE_CLASSES, findField, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

const STATUS_META: Record<ServiceStatus, { label: string; tone: SemanticTone }> = {
  operational: { label: 'Operational', tone: 'positive' },
  degraded: { label: 'Degraded', tone: 'warning' },
  outage: { label: 'Outage', tone: 'negative' },
};

export const SystemHealthCard: React.FC<ISystemHealthCard> = (props) => {
  const healthField = findField<ICardField<'health-status', IHealthStatusFieldValue>>(
    props.fields,
    'health-status',
  );

  if (!healthField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { services } = healthField.value;

  return (
    <BaseCard {...props}>
      <div className="divide-y divide-[var(--sd-border)]" style={toReactStyle(healthField.styles)}>
        {services.map((svc) => {
          const meta = STATUS_META[svc.status];
          const tone = TONE_CLASSES[meta.tone];

          return (
            <div
              key={svc.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 shrink-0 rounded-full ${tone.dot}`} />
                  <span className="truncate text-xs font-medium text-[var(--sd-text-primary)] sm:text-sm">
                    {svc.name}
                  </span>
                </div>
                {svc.region && (
                  <p className="pl-4 text-[11px] text-[var(--sd-text-muted)]">{svc.region}</p>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs tabular-nums">
                <span className="text-[var(--sd-text-secondary)]">
                  {svc.uptimePercent.toFixed(2)}%
                </span>
                <span className="w-14 text-right text-[var(--sd-text-muted)]">
                  {svc.latencyMs} ms
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${tone.bg} ${tone.text}`}
                >
                  {meta.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </BaseCard>
  );
};
