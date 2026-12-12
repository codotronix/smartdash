import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  IBarChartCard,
  IBarChartFieldValue,
  ICardField,
  INumberFieldValue,
} from '../../types/card';
import { CHART_COLORS, findField, formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

export const BarChartCard: React.FC<IBarChartCard> = (props) => {
  const chartField = findField<ICardField<'bar-chart', IBarChartFieldValue>>(
    props.fields,
    'bar-chart',
  );
  const summaryNumber = findField<ICardField<'number', INumberFieldValue>>(props.fields, 'number');

  if (!chartField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const {
    layout = 'vertical',
    mode = 'grouped',
    series,
    data,
    yAxisUnit = '',
    showGrid = true,
    showLegend = series.length > 1,
  } = chartField.value;

  const isHorizontal = layout === 'horizontal';

  return (
    <BaseCard {...props}>
      <div className="flex flex-col gap-3" style={toReactStyle(chartField.styles)}>
        {summaryNumber && (
          <div className="text-2xl font-semibold tracking-tight text-[var(--sd-text-primary)] tabular-nums">
            {summaryNumber.value.formatted ??
              formatNumber(summaryNumber.value.amount, {
                prefix: summaryNumber.value.prefix,
                suffix: summaryNumber.value.suffix,
              })}
          </div>
        )}

        <div className="h-56 w-full sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout={isHorizontal ? 'vertical' : 'horizontal'}
              margin={{ top: 8, right: 12, left: isHorizontal ? 16 : -12, bottom: 0 }}
            >
              {showGrid && (
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--sd-border)"
                  horizontal={!isHorizontal}
                  vertical={isHorizontal}
                />
              )}

              {isHorizontal ? (
                <>
                  <XAxis
                    type="number"
                    tick={{ fill: 'var(--sd-text-muted)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${v}${yAxisUnit}`}
                  />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={84}
                    tick={{ fill: 'var(--sd-text-secondary)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                </>
              ) : (
                <>
                  <XAxis
                    dataKey="label"
                    tick={{ fill: 'var(--sd-text-muted)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'var(--sd-text-muted)', fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `${v}${yAxisUnit}`}
                  />
                </>
              )}

              <Tooltip
                cursor={{ fill: 'var(--sd-bg-subtle)' }}
                contentStyle={{
                  backgroundColor: 'var(--sd-bg-card)',
                  borderColor: 'var(--sd-border)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: 'var(--sd-text-primary)',
                }}
              />
              {showLegend && <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />}

              {series.map((s, idx) => (
                <Bar
                  key={s.key}
                  dataKey={s.key}
                  name={s.label}
                  stackId={mode === 'stacked' ? 'stack' : undefined}
                  fill={s.color ?? CHART_COLORS[idx % CHART_COLORS.length]}
                  radius={mode === 'stacked' ? [0, 0, 0, 0] : [4, 4, 0, 0]}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </BaseCard>
  );
};
