import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import executiveOverviewJson from '../../../../synthetic-data/pages/executive-overview.json';
import storeIntelligenceJson from '../../../../synthetic-data/pages/store-intelligence.json';
import ecommerceFunnelJson from '../../../../synthetic-data/pages/ecommerce-funnel.json';
import warehouseInventoryJson from '../../../../synthetic-data/pages/warehouse-inventory.json';
import type { IPage } from '../../types/page';
import { syntheticBatchedFetcher } from '../../mocks/syntheticFetcher';
import { DashboardShell } from './DashboardShell';

const ALL_PAGES: IPage[] = [
  executiveOverviewJson as unknown as IPage,
  storeIntelligenceJson as unknown as IPage,
  ecommerceFunnelJson as unknown as IPage,
  warehouseInventoryJson as unknown as IPage,
];

const meta = preview.meta({
  component: DashboardShell,
  parameters: {
    layout: 'fullscreen',
  },
});

export const ExecutiveOmnichannelOverview = meta.story({
  args: {
    pages: ALL_PAGES,
    initialSlug: 'executive-overview',
    fetcher: syntheticBatchedFetcher,
    showDebugMeta: true,
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('NYC SoHo Flagship')).toBeInTheDocument();
  },
});

export const InStoreSensorIntelligence = meta.story({
  args: {
    pages: ALL_PAGES,
    initialSlug: 'store-intelligence',
    fetcher: syntheticBatchedFetcher,
    showDebugMeta: true,
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('284,600')).toBeInTheDocument();
  },
});

export const EcommerceConversionFunnel = meta.story({
  args: {
    pages: ALL_PAGES,
    initialSlug: 'ecommerce-funnel',
    fetcher: syntheticBatchedFetcher,
    showDebugMeta: true,
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Shopper Checkout Funnel')).toBeInTheDocument();
  },
});

export const WarehouseInventoryOperations = meta.story({
  args: {
    pages: ALL_PAGES,
    initialSlug: 'warehouse-inventory',
    fetcher: syntheticBatchedFetcher,
    showDebugMeta: true,
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Merino Wool Overcoat')).toBeInTheDocument();
  },
});

export const MobileComposition375px = meta.story({
  args: {
    pages: ALL_PAGES,
    initialSlug: 'executive-overview',
    fetcher: syntheticBatchedFetcher,
    forcedWidthPx: 375,
    showDebugMeta: true,
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[400px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    await expect(await canvas.findByText(/Layout: layout-mobile/i)).toBeInTheDocument();
  },
});

export const MultipageNavigationTest = meta.story({
  args: {
    pages: ALL_PAGES,
    initialSlug: 'executive-overview',
    fetcher: syntheticBatchedFetcher,
    showDebugMeta: true,
  },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('NYC SoHo Flagship')).toBeInTheDocument();
    const warehouseNav = canvas.getByRole('button', {
      name: /warehouse & inventory operations/i,
    });
    await userEvent.click(warehouseNav);
    await expect(await canvas.findByText('Merino Wool Overcoat')).toBeInTheDocument();
  },
});
