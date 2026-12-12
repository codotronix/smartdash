import React, { useId } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  ICardField,
  ILineAreaChartCard,
  ILineChartFieldValue,
  INumberFieldValue,
  ITrendFieldValue,
} from '../../types/card';
import { CHART_COLORS, findField, formatNumber, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';
import { TrendBadge } from '../base/TrendBadge';

export const LineAreaChartCard: React.FC<ILineAreaChartCard> = (props) => {
  const uid = useId();
  const chartField = findField<ICardField<'line-chart', ILineChartFieldValue>>(
    props.fields,
    'line-chart',
  );
  const summaryNumber = findField<ICardField<'number', INumberFieldValue>>(props.fields, 'number');
  const summaryTrend = findField<ICardField<'trend', ITrendFieldValue>>(props.fields, 'trend');

  if (!chartField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const {
    variant = 'area',
    series,
    data,
    yAxisUnit = '',
    showGrid = true,
    showLegend = series.length > 1,
  } = chartField.value;

  const ChartComponent = variant === 'area' ? AreaChart : LineChart;

  return (
    <BaseCard {...props}>
      <div className="flex flex-col gap-3" style={toReactStyle(chartField.styles)}>
        {(summaryNumber || summaryTrend) && (
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            {summaryNumber && (
              <span className="text-2xl font-semibold tracking-tight text-[var(--sd-text-primary)] tabular-nums">
                {summaryNumber.value.formatted ??
                  formatNumber(summaryNumber.value.amount, {
                    prefix: summaryNumber.value.prefix,
                    suffix: summaryNumber.value.suffix,
                  })}
              </span>
            )}
            {summaryTrend && <TrendBadge trend={summaryTrend.value} />}
          </div>
        )}

        <div className="h-56 w-full sm:h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ChartComponent data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
              {variant === 'area' && (
                <defs>
                  {series.map((s, idx) => {
                    const color = s.color ?? CHART_COLORS[idx % CHART_COLORS.length];
                    return (
                      <linearGradient key={s.key} id={`${uid}-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={color} stopOpacity={0.22} />
                        <stop offset="95%" stopColor={color} stopOpacity={0} />
                      </linearGradient>
                    );
                  })}
                </defs>
              )}

              {showGrid && (
                <CartesianGrid strokeDasharray="3 3" stroke="var(--sd-border)" vertical={false} />
              )}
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
                tickFormatter={(val: number) => `${val}${yAxisUnit}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--sd-bg-card)',
                  borderColor: 'var(--sd-border)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: 'var(--sd-text-primary)',
                }}
              />
              {showLegend && (
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              )}

              {series.map((s, idx) => {
                const color = s.color ?? CHART_COLORS[idx % CHART_COLORS.length];
                return variant === 'area' ? (
                  <Area
                    key={s.key}
                    type="monotone"
                    dataKey={s.key}
                    name={s.label}
                    stroke={color}
                    strokeWidth={2}
                    fill={`url(#${uid}-${s.key})`}
                    activeDot={{ r: 4 }}
                  />
                ) : (
                  <Line
                    key={s.key}
                    type="monotone"
                    dataKey={s.key}
                    name={s.label}
                    stroke={color}
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 4 }}
                  />
                );
              })}
            </ChartComponent>
          </ResponsiveContainer>
        </div>
      </div>
    </BaseCard>
  );
};
