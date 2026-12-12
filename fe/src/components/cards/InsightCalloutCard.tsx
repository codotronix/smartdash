import React from 'react';
import { AlertTriangle, CheckCircle2, Info, Sparkles, XCircle } from 'lucide-react';
import type { ICardField, IInsightCalloutCard, IInsightFieldValue, SemanticTone } from '../../types/card';
import { TONE_CLASSES, findField, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

const SEVERITY_MAP: Record<
  IInsightFieldValue['severity'],
  { tone: SemanticTone; Icon: React.ComponentType<{ className?: string }> }
> = {
  positive: { tone: 'positive', Icon: CheckCircle2 },
  info: { tone: 'info', Icon: Info },
  warning: { tone: 'warning', Icon: AlertTriangle },
  critical: { tone: 'negative', Icon: XCircle },
};

export const InsightCalloutCard: React.FC<IInsightCalloutCard> = ({ onAction, ...props }) => {
  const insightField = findField<ICardField<'insight', IInsightFieldValue>>(
    props.fields,
    'insight',
  );

  if (!insightField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { severity, headline, description, metricImpact, actionLabel } = insightField.value;
  const { tone, Icon } = SEVERITY_MAP[severity];
  const toneClass = TONE_CLASSES[tone];

  return (
    <BaseCard {...props}>
      <div
        className={`rounded-lg border border-[var(--sd-border)] p-3.5 ${toneClass.bg}`}
        style={toReactStyle(insightField.styles)}
      >
        <div className="flex items-start gap-3">
          <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${toneClass.text}`} />
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-[var(--sd-text-primary)]">
                {headline}
              </h4>
              {metricImpact && (
                <span
                  className={`inline-flex items-center gap-1 rounded-md bg-[var(--sd-bg-card)] px-2 py-0.5 text-[11px] font-semibold tabular-nums ${toneClass.text}`}
                >
                  <Sparkles className="h-3 w-3" />
                  {metricImpact}
                </span>
              )}
            </div>
            <p className="text-xs leading-relaxed text-[var(--sd-text-secondary)]">
              {description}
            </p>
            {actionLabel && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onAction}
                  className="inline-flex items-center rounded-md border border-[var(--sd-border-strong)] bg-[var(--sd-bg-card)] px-2.5 py-1 text-xs font-medium text-[var(--sd-text-primary)] transition-colors hover:bg-[var(--sd-bg-hover)]"
                >
                  {actionLabel}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </BaseCard>
  );
};
