import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { GlobalFilterBar } from './GlobalFilterBar';

const SCOPE_OPTIONS = {
  canSelectCountry: true,
  canSelectStore: true,
  countries: [
    { code: 'US', name: 'United States', region: 'North America' },
    { code: 'DE', name: 'Germany', region: 'Europe' },
  ],
  stores: [
    { id: 'us-nyc-soho', name: 'NYC SoHo Flagship', countryCode: 'US', city: 'New York', format: 'Flagship' },
    { id: 'de-ber-mitte', name: 'Berlin Mitte', countryCode: 'DE', city: 'Berlin', format: 'Flagship' },
  ],
};

const meta = preview.meta({
  component: GlobalFilterBar,
  parameters: { layout: 'padded' },
});

export const ExecutiveGlobalDrillDown = meta.story({
  args: {
    dateRange: '30D',
    countryCode: null,
    storeId: null,
    scopeOptions: SCOPE_OPTIONS,
    onDateRangeChange: fn(),
    onCountryChange: fn(),
    onStoreChange: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const timeline = canvas.getByLabelText(/select timeline/i);
    await userEvent.selectOptions(timeline, '6M');
    await expect(args.onDateRangeChange).toHaveBeenCalledWith('6M');
  },
});

export const CountryManagerLocked = meta.story({
  args: {
    dateRange: '30D',
    countryCode: 'US',
    storeId: null,
    scopeOptions: {
      ...SCOPE_OPTIONS,
      canSelectCountry: false,
      canSelectStore: true,
    },
    onDateRangeChange: fn(),
    onCountryChange: fn(),
    onStoreChange: fn(),
  },
});

export const StoreManagerLocked = meta.story({
  args: {
    dateRange: '7D',
    countryCode: 'US',
    storeId: 'us-nyc-soho',
    scopeOptions: {
      canSelectCountry: false,
      canSelectStore: false,
      countries: [{ code: 'US', name: 'United States', region: 'North America' }],
      stores: [{ id: 'us-nyc-soho', name: 'NYC SoHo Flagship', countryCode: 'US', city: 'New York', format: 'Flagship' }],
    },
    onDateRangeChange: fn(),
    onCountryChange: fn(),
    onStoreChange: fn(),
  },
});
