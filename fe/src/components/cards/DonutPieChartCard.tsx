import React from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { ICardField, IDonutChartFieldValue, IDonutPieChartCard } from '../../types/card';
import { CHART_COLORS, findField, formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

export const DonutPieChartCard: React.FC<IDonutPieChartCard> = (props) => {
  const chartField = findField<ICardField<'donut-chart', IDonutChartFieldValue>>(
    props.fields,
    'donut-chart',
  );

  if (!chartField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { segments, centerLabel, centerValue, variant = 'donut' } = chartField.value;
  const total = segments.reduce((acc, s) => acc + s.value, 0) || 1;

  return (
    <BaseCard {...props}>
      <div
        className="flex flex-col items-center gap-4 sm:flex-row sm:items-center"
        style={toReactStyle(chartField.styles)}
      >
        <div className="relative h-44 w-44 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={segments}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={variant === 'donut' ? '64%' : 0}
                outerRadius="88%"
                paddingAngle={variant === 'donut' ? 2 : 0}
                stroke="none"
              >
                {segments.map((seg, idx) => (
                  <Cell
                    key={seg.name}
                    fill={seg.color ?? CHART_COLORS[idx % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--sd-bg-card)',
                  borderColor: 'var(--sd-border)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: 'var(--sd-text-primary)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {variant === 'donut' && (centerValue || centerLabel) && (
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              {centerValue && (
                <span className="text-lg font-semibold text-[var(--sd-text-primary)] tabular-nums">
                  {centerValue}
                </span>
              )}
              {centerLabel && (
                <span className="text-[11px] text-[var(--sd-text-muted)]">{centerLabel}</span>
              )}
            </div>
          )}
        </div>

        <div className="w-full flex-1 space-y-2">
          {segments.map((seg, idx) => {
            const pct = ((seg.value / total) * 100).toFixed(1);
            const color = seg.color ?? CHART_COLORS[idx % CHART_COLORS.length];
            return (
              <div key={seg.name} className="flex items-center justify-between gap-2 text-xs">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="truncate text-[var(--sd-text-secondary)]">{seg.name}</span>
                </div>
                <div className="flex shrink-0 items-center gap-2 tabular-nums">
                  <span className="font-medium text-[var(--sd-text-primary)]">
                    {seg.formattedValue ?? formatNumber(seg.value)}
                  </span>
                  <span className="w-11 text-right text-[var(--sd-text-muted)]">{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </BaseCard>
  );
};
