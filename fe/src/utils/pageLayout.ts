import type { IPage, IPageLayout } from '../types/page';

/**
 * Parses a viewport range key like ':400', '400:900', '1200:' into [min, max).
 */
export function parseViewportRange(rangeKey: string): { min: number; max: number } {
  const [minStr, maxStr] = rangeKey.split(':');
  const min = minStr ? Number(minStr) : 0;
  const max = maxStr ? Number(maxStr) : Number.POSITIVE_INFINITY;
  return {
    min: Number.isFinite(min) ? min : 0,
    max: Number.isFinite(max) ? max : Number.POSITIVE_INFINITY,
  };
}

/**
 * Resolves the active IPageLayout for a given viewport width in pixels.
 */
export function resolveLayoutForWidth(page: IPage, widthPx: number): {
  rangeKey: string;
  layout: IPageLayout | undefined;
} {
  const entries = Object.entries(page.compositions);

  for (const [rangeKey, layoutId] of entries) {
    const { min, max } = parseViewportRange(rangeKey);
    if (widthPx >= min && widthPx < max) {
      return { rangeKey, layout: page.layouts[layoutId] };
    }
  }

  // Fallback to the largest or first defined layout
  const lastEntry = entries[entries.length - 1];
  if (lastEntry) {
    return { rangeKey: lastEntry[0], layout: page.layouts[lastEntry[1]] };
  }

  const firstLayout = Object.values(page.layouts)[0];
  return { rangeKey: 'default', layout: firstLayout };
}

/**
 * Converts a flexWidthRatio string like '1:2:1' into CSS Grid template columns: '1fr 2fr 1fr'.
 */
export function parseFlexWidthRatio(ratio: string, count: number): string {
  const parts = ratio
    .split(':')
    .map((p) => Number(p.trim()))
    .filter((n) => Number.isFinite(n) && n > 0);

  if (parts.length === 0) {
    return `repeat(${Math.max(1, count)}, minmax(0, 1fr))`;
  }

  const normalized = Array.from({ length: Math.max(1, count) }, (_, i) => parts[i] ?? 1);
  return normalized.map((n) => `minmax(0, ${n}fr)`).join(' ');
}
