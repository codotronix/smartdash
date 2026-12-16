import { describe, expect, it, vi } from 'vitest';
import { renderElement } from '../../test/renderHelper';
import type { IGlobeStorePoint } from '../../types/globe';
import { StoreGlobeCard } from './StoreGlobeCard';

const STORES: IGlobeStorePoint[] = [
  {
    id: 'us-nyc-soho',
    name: 'NYC SoHo Flagship',
    city: 'New York',
    countryCode: 'US',
    format: 'Flagship',
    lat: 40.7233,
    lng: -74.003,
    revenue: 2340000,
    orders: 26800,
    footfall: 76500,
    topMetrics: [
      { label: 'Gross Sales', value: '$2.34M' },
      { label: 'Total Orders', value: '26,800' },
      { label: 'Footfall', value: '76,500' },
    ],
  },
  {
    id: 'jp-tok-shibuya',
    name: 'Tokyo Shibuya Flagship',
    city: 'Tokyo',
    countryCode: 'JP',
    format: 'Flagship',
    lat: 35.6595,
    lng: 139.7004,
    revenue: 2280000,
    orders: 26100,
    footfall: 84600,
    topMetrics: [
      { label: 'Gross Sales', value: '$2.28M' },
      { label: 'Total Orders', value: '26,100' },
      { label: 'Footfall', value: '84,600' },
    ],
  },
];

describe('StoreGlobeCard', () => {
  it('renders title, zoom/reset controls, and selected store top-3 metrics', async () => {
    const onSelectStore = vi.fn();
    const { container, unmount } = await renderElement(
      <StoreGlobeCard
        stores={STORES}
        selectedStoreId="jp-tok-shibuya"
        selectedCountryCode="JP"
        onSelectStore={onSelectStore}
        theme="dark"
        dateRange="30D"
      />,
    );

    expect(container.textContent).toContain('Global Store Network');
    expect(container.textContent).toContain('2 accessible stores (30D)');
    expect(container.textContent).toContain('Tokyo Shibuya Flagship');
    expect(container.textContent).toContain('$2.28M');
    expect(container.textContent).toContain('26,100');
    expect(container.textContent).toContain('84,600');

    const resetBtn = container.querySelector('button[aria-label="Reset globe view"]') as HTMLButtonElement;
    expect(resetBtn).not.toBeNull();
    resetBtn.click();
    expect(onSelectStore).toHaveBeenCalledWith(null);

    await unmount();
  });
});
