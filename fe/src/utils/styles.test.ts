import { describe, expect, it } from 'vitest';
import { findField, formatNumber, toReactStyle } from './styles';
import type { ICardField } from '../types/card';

describe('styles utils', () => {
  it('converts kebab-case and preserves CSS custom properties in toReactStyle', () => {
    expect(toReactStyle(undefined)).toBeUndefined();
    expect(
      toReactStyle({
        'border-color': 'red',
        fontSize: '14px',
        '--custom-var': '10px',
      }),
    ).toEqual({
      borderColor: 'red',
      fontSize: '14px',
      '--custom-var': '10px',
    });
  });

  it('finds field by type and optional name', () => {
    const fields: ICardField[] = [
      { name: 'primary', type: 'number', value: { amount: 10 } },
      { name: 'secondary', type: 'number', value: { amount: 20 } },
      { name: 'note', type: 'text', value: 'hello' },
    ];
    expect(findField(fields, 'text')?.value).toBe('hello');
    expect(findField(fields, 'number', 'secondary')?.value).toEqual({ amount: 20 });
    expect(findField(fields, 'funnel')).toBeUndefined();
  });

  it('formats numbers with prefix, suffix, and compact notation', () => {
    expect(formatNumber(1234.56, { prefix: '$' })).toBe('$1,234.56');
    expect(formatNumber(98.5, { suffix: '%' })).toBe('98.5%');
    expect(formatNumber(1500000, { prefix: '$', compact: true })).toBe('$1.5M');
  });
});
