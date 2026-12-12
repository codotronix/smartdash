import React from 'react';
import type { ICardField, IHeatmapFieldValue, IHeatmapMatrixCard } from '../../types/card';
import { findField, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

const SCALE_RGB: Record<'blue' | 'emerald' | 'amber', string> = {
  blue: '29, 78, 216',
  emerald: '4, 120, 87',
  amber: '180, 83, 9',
};

export const HeatmapMatrixCard: React.FC<IHeatmapMatrixCard> = (props) => {
  const heatmapField = findField<ICardField<'heatmap', IHeatmapFieldValue>>(
    props.fields,
    'heatmap',
  );

  if (!heatmapField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { xLabels, yLabels, cells, unit = '', colorScale = 'blue' } = heatmapField.value;
  const rgb = SCALE_RGB[colorScale];
  const values = cells.map((c) => c.value);
  const min = Math.min(...values, 0);
  const max = Math.max(...values, 1);
  const range = max - min || 1;

  const cellMap = new Map(cells.map((c) => [`${c.y}__${c.x}`, c]));

  return (
    <BaseCard {...props}>
      <div className="overflow-x-auto" style={toReactStyle(heatmapField.styles)}>
        <div className="min-w-[420px]">
          <div
            className="grid gap-1"
            style={{
              gridTemplateColumns: `68px repeat(${xLabels.length}, minmax(0, 1fr))`,
            }}
          >
            <div />
            {xLabels.map((x) => (
              <div
                key={x}
                className="pb-1 text-center text-[11px] font-medium text-[var(--sd-text-muted)]"
              >
                {x}
              </div>
            ))}

            {yLabels.map((y) => (
              <React.Fragment key={y}>
                <div className="flex items-center pr-2 text-[11px] font-medium text-[var(--sd-text-secondary)]">
                  {y}
                </div>
                {xLabels.map((x) => {
                  const cell = cellMap.get(`${y}__${x}`);
                  const val = cell?.value ?? 0;
                  const alpha = 0.08 + ((val - min) / range) * 0.84;
                  const textLight = alpha > 0.72;
                  return (
                    <div
                      key={`${y}-${x}`}
                      title={`${y} · ${x}: ${cell?.formattedValue ?? `${val}${unit}`}`}
                      className="flex h-7 items-center justify-center rounded text-[10px] font-medium tabular-nums transition-transform hover:scale-[1.04]"
                      style={{
                        backgroundColor: `rgba(${rgb}, ${alpha.toFixed(2)})`,
                        color: textLight ? '#ffffff' : 'var(--sd-text-primary)',
                      }}
                    >
                      {cell?.formattedValue ?? `${val}${unit}`}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </BaseCard>
  );
};
