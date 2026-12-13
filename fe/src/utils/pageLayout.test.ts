import { describe, expect, it } from 'vitest';
import { parseFlexWidthRatio, parseViewportRange, resolveLayoutForWidth } from './pageLayout';
import type { IPage } from '../types/page';

describe('pageLayout utils', () => {
  it('parses open and closed viewport ranges', () => {
    expect(parseViewportRange(':400')).toEqual({ min: 0, max: 400 });
    expect(parseViewportRange('400:900')).toEqual({ min: 400, max: 900 });
    expect(parseViewportRange('1200:')).toEqual({ min: 1200, max: Number.POSITIVE_INFINITY });
  });

  it('resolves layout for width and falls back cleanly', () => {
    const page: IPage = {
      id: 'p1',
      slug: 'p1',
      title: 'Test Page',
      compositions: {
        ':400': 'mobile',
        '400:900': 'tablet',
        '900:': 'desktop',
      },
      layouts: {
        mobile: { id: 'mobile', rowIds: [] },
        tablet: { id: 'tablet', rowIds: [] },
        desktop: { id: 'desktop', rowIds: [] },
      },
      rows: {},
      components: {},
    };

    expect(resolveLayoutForWidth(page, 375).layout?.id).toBe('mobile');
    expect(resolveLayoutForWidth(page, 768).layout?.id).toBe('tablet');
    expect(resolveLayoutForWidth(page, 1440).layout?.id).toBe('desktop');

    const fallbackPage: IPage = {
      ...page,
      compositions: { '1200:': 'desktop' },
    };
    expect(resolveLayoutForWidth(fallbackPage, 500).layout?.id).toBe('desktop');
  });

  it('parses flexWidthRatio into CSS grid tracks', () => {
    expect(parseFlexWidthRatio('1:2:1', 3)).toBe('minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr)');
    expect(parseFlexWidthRatio('invalid', 2)).toBe('repeat(2, minmax(0, 1fr))');
    expect(parseFlexWidthRatio('2', 3)).toBe('minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)');
  });
});
