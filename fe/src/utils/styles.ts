import type { CSSProperties } from 'react';
import type { CardStyles, ICardField, SemanticTone } from '../types/card';

/**
 * Converts a `{ [cssProperty: string]: string }` override map into a React CSSProperties object.
 * Supports both camelCase (`fontSize`) and kebab-case (`font-size`) keys.
 */
export function toReactStyle(styles?: CardStyles): CSSProperties | undefined {
  if (!styles) return undefined;
  const result: Record<string, string> = {};
  for (const [key, value] of Object.entries(styles)) {
    const camelKey = key.startsWith('--')
      ? key
      : key.replace(/-([a-z])/g, (_, char: string) => char.toUpperCase());
    result[camelKey] = value;
  }
  return result as CSSProperties;
}

/**
 * Finds the first field matching a given type (and optional name).
 */
export function findField<TField extends ICardField>(
  fields: ICardField[],
  type: TField['type'],
  name?: string,
): TField | undefined {
  return fields.find(
    (field) => field.type === type && (name === undefined || field.name === name),
  ) as TField | undefined;
}

/**
 * Formats a numeric value compactly or with locale separators.
 */
export function formatNumber(
  amount: number,
  options?: { prefix?: string; suffix?: string; compact?: boolean },
): string {
  const formatted = options?.compact
    ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(amount)
    : new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(amount);
  return `${options?.prefix ?? ''}${formatted}${options?.suffix ?? ''}`;
}

export const TONE_CLASSES: Record<SemanticTone, { text: string; bg: string; dot: string }> = {
  positive: {
    text: 'text-[var(--sd-positive)]',
    bg: 'bg-[var(--sd-positive-soft)]',
    dot: 'bg-[var(--sd-positive)]',
  },
  negative: {
    text: 'text-[var(--sd-negative)]',
    bg: 'bg-[var(--sd-negative-soft)]',
    dot: 'bg-[var(--sd-negative)]',
  },
  warning: {
    text: 'text-[var(--sd-warning)]',
    bg: 'bg-[var(--sd-warning-soft)]',
    dot: 'bg-[var(--sd-warning)]',
  },
  info: {
    text: 'text-[var(--sd-info)]',
    bg: 'bg-[var(--sd-info-soft)]',
    dot: 'bg-[var(--sd-info)]',
  },
  neutral: {
    text: 'text-[var(--sd-text-secondary)]',
    bg: 'bg-[var(--sd-bg-subtle)]',
    dot: 'bg-[var(--sd-text-muted)]',
  },
};

export const CHART_COLORS = [
  'var(--sd-chart-1)',
  'var(--sd-chart-2)',
  'var(--sd-chart-3)',
  'var(--sd-chart-4)',
  'var(--sd-chart-5)',
  'var(--sd-chart-6)',
] as const;
