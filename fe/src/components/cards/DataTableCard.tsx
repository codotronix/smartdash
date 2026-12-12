import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import type { ICardField, IDataTableCard, ITableFieldValue, TableCellValue } from '../../types/card';
import { TONE_CLASSES, findField, toReactStyle } from '../../utils/styles';
import { BaseCard } from '../base/BaseCard';

function getComparableValue(val: TableCellValue): string | number {
  if (typeof val === 'object' && val !== null) return val.label;
  return val;
}

export const DataTableCard: React.FC<IDataTableCard> = (props) => {
  const tableField = findField<ICardField<'table', ITableFieldValue>>(props.fields, 'table');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const sortedRows = useMemo(() => {
    if (!tableField) return [];
    const { rows, maxRows } = tableField.value;
    const copy = [...rows];
    if (sortKey) {
      copy.sort((a, b) => {
        const av = getComparableValue(a[sortKey]);
        const bv = getComparableValue(b[sortKey]);
        if (typeof av === 'number' && typeof bv === 'number') {
          return sortDir === 'asc' ? av - bv : bv - av;
        }
        return sortDir === 'asc'
          ? String(av).localeCompare(String(bv))
          : String(bv).localeCompare(String(av));
      });
    }
    return maxRows ? copy.slice(0, maxRows) : copy;
  }, [tableField, sortKey, sortDir]);

  if (!tableField) {
    return <BaseCard {...props} fields={[]} />;
  }

  const { columns } = tableField.value;

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  return (
    <BaseCard {...props}>
      <div className="overflow-x-auto" style={toReactStyle(tableField.styles)}>
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--sd-border)] text-[var(--sd-text-muted)]">
              {columns.map((col) => {
                const alignClass =
                  col.align === 'right'
                    ? 'text-right'
                    : col.align === 'center'
                      ? 'text-center'
                      : 'text-left';
                const isSorted = sortKey === col.key;
                return (
                  <th key={col.key} className={`py-2 pr-3 font-medium last:pr-0 ${alignClass}`}>
                    {col.sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(col.key)}
                        className="inline-flex items-center gap-1 hover:text-[var(--sd-text-primary)]"
                      >
                        {col.label}
                        {isSorted ? (
                          sortDir === 'asc' ? (
                            <ArrowUp className="h-3 w-3" />
                          ) : (
                            <ArrowDown className="h-3 w-3" />
                          )
                        ) : (
                          <ArrowUpDown className="h-3 w-3 opacity-50" />
                        )}
                      </button>
                    ) : (
                      col.label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--sd-border)]">
            {sortedRows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors hover:bg-[var(--sd-bg-hover)]"
              >
                {columns.map((col) => {
                  const cell = row[col.key];
                  const alignClass =
                    col.align === 'right'
                      ? 'text-right tabular-nums'
                      : col.align === 'center'
                        ? 'text-center'
                        : 'text-left';

                  if (typeof cell === 'object' && cell !== null) {
                    const tone = TONE_CLASSES[cell.tone];
                    return (
                      <td key={col.key} className={`py-2.5 pr-3 last:pr-0 ${alignClass}`}>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-medium ${tone.bg} ${tone.text}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                          {cell.label}
                        </span>
                      </td>
                    );
                  }

                  return (
                    <td
                      key={col.key}
                      className={`py-2.5 pr-3 text-[var(--sd-text-primary)] last:pr-0 ${alignClass}`}
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </BaseCard>
  );
};
