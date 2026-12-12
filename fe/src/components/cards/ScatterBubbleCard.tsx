import React from 'react';
import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import type { ICardField, IScatterBubbleCard, IScatterFieldValue } from '../../types/card';
import { CHART_COLORS, findField, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

export const ScatterBubbleCard: React.FC<IScatterBubbleCard> = (props) => {
  const scatterField = findField<ICardField<'scatter-chart', IScatterFieldValue>>(
    props.fields,
    'scatter-chart',
  );

  if (!scatterField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { xLabel, yLabel, points, showBubbles = true } = scatterField.value;
  const groups = Array.from(new Set(points.map((p) => p.group ?? 'Default')));

  return (
    <BaseCard {...props}>
      <div className="h-60 w-full sm:h-68" style={toReactStyle(scatterField.styles)}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 14, left: -8, bottom: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--sd-border)" />
            <XAxis
              type="number"
              dataKey="x"
              name={xLabel}
              tick={{ fill: 'var(--sd-text-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              label={{
                value: xLabel,
                position: 'insideBottom',
                offset: -10,
                fill: 'var(--sd-text-muted)',
                fontSize: 11,
              }}
            />
            <YAxis
              type="number"
              dataKey="y"
              name={yLabel}
              tick={{ fill: 'var(--sd-text-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            {showBubbles && <ZAxis type="number" dataKey="z" range={[60, 420]} />}
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: 'var(--sd-bg-card)',
                borderColor: 'var(--sd-border)',
                borderRadius: '8px',
                fontSize: '12px',
                color: 'var(--sd-text-primary)',
              }}
            />
            {groups.map((group, idx) => (
              <Scatter
                key={group}
                name={group}
                data={points.filter((p) => (p.group ?? 'Default') === group)}
                fill={CHART_COLORS[idx % CHART_COLORS.length]}
                fillOpacity={0.78}
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </BaseCard>
  );
};
