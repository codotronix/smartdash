import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import type { IGlobeStorePoint } from '../../types/globe';
import { StoreGlobeCard } from './StoreGlobeCard';

const SAMPLE_STORES: IGlobeStorePoint[] = [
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
    id: 'uk-lon-regent',
    name: 'London Regent St.',
    city: 'London',
    countryCode: 'UK',
    format: 'Flagship',
    lat: 51.5101,
    lng: -0.1342,
    revenue: 2070000,
    orders: 23800,
    footfall: 66300,
    topMetrics: [
      { label: 'Gross Sales', value: '$2.07M' },
      { label: 'Total Orders', value: '23,800' },
      { label: 'Footfall', value: '66,300' },
    ],
  },
  {
    id: 'de-ber-mitte',
    name: 'Berlin Mitte',
    city: 'Berlin',
    countryCode: 'DE',
    format: 'Flagship',
    lat: 52.52,
    lng: 13.405,
    revenue: 1260000,
    orders: 14500,
    footfall: 41700,
    topMetrics: [
      { label: 'Gross Sales', value: '$1.26M' },
      { label: 'Total Orders', value: '14,500' },
      { label: 'Footfall', value: '41,700' },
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

const meta = preview.meta({
  component: StoreGlobeCard,
  parameters: { layout: 'padded' },
  args: {
    stores: SAMPLE_STORES,
    selectedStoreId: null,
    selectedCountryCode: null,
    onSelectStore: fn(),
    theme: 'light',
    dateRange: '30D',
  },
});

export const GlobalLight = meta.story({
  play: async ({ canvas }) => {
    expect(await canvas.findByText('Global Store Network')).toBeVisible();
    expect(canvas.getByRole('button', { name: 'Zoom in globe' })).toBeVisible();
  },
});

export const DarkThemeSelectedStore = meta.story({
  args: {
    theme: 'dark',
    selectedCountryCode: 'JP',
    selectedStoreId: 'jp-tok-shibuya',
  },
  globals: { theme: 'dark' },
  play: async ({ canvas }) => {
    expect(await canvas.findByText('Tokyo Shibuya Flagship')).toBeVisible();
    expect(canvas.getByText('$2.28M')).toBeVisible();
  },
});

export const Loading = meta.story({
  args: {
    isLoading: true,
  },
});
