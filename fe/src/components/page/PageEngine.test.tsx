import { describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import executiveOverviewJson from '../../../../synthetic-data/pages/executive-overview.json';
import warehouseInventoryJson from '../../../../synthetic-data/pages/warehouse-inventory.json';
import { clickElement, renderElement } from '../../test/renderHelper';
import type { IPage } from '../../types/page';
import { syntheticBatchedFetcher } from '../../mocks/syntheticFetcher';
import { CardRenderer } from './CardRenderer';
import { DashboardShell } from './DashboardShell';
import { PageRenderer } from './PageRenderer';

const EXEC_PAGE = executiveOverviewJson as unknown as IPage;
const WH_PAGE = warehouseInventoryJson as unknown as IPage;

describe('PageRenderer, CardRenderer & DashboardShell', () => {
  it('renders error card for unknown templateId in CardRenderer', async () => {
    const { container, unmount } = await renderElement(
      <CardRenderer
        component={{
          id: 'bad',
          templateId: 'unknown-tpl' as never,
          title: 'Broken',
          isCollapsible: false,
          api: '',
          values: {},
          fields: [],
        }}
      />,
    );
    expect(container.textContent).toContain('Unknown card template');
    await unmount();
  });

  it('renders PageRenderer with forcedWidthPx, skeleton loading, and batched hydration', async () => {
    let resolveFetch!: (val: Record<string, Record<string, unknown>>) => void;
    const slowFetcher = vi.fn(
      () =>
        new Promise<Record<string, Record<string, unknown>>>((res) => {
          resolveFetch = res;
        }),
    );

    const { container, unmount } = await renderElement(
      <PageRenderer page={EXEC_PAGE} forcedWidthPx={375} fetcher={slowFetcher} showDebugMeta={true} />,
    );

    expect(container.textContent).toContain('Layout: layout-mobile');
    expect(container.querySelector('[role="status"]')).not.toBeNull();

    await act(async () => {
      resolveFetch(await syntheticBatchedFetcher({ api: '/api/v1/retail/executive', components: Object.values(EXEC_PAGE.components).map((c) => ({ componentId: c.id, templateId: c.templateId, fieldNames: c.fields.map((f) => f.name) })) }));
    });

    expect(container.textContent).toContain('NYC SoHo Flagship');
    await unmount();
  });

  it('switches pages in DashboardShell', async () => {
    const { container, unmount } = await renderElement(
      <DashboardShell
        pages={[EXEC_PAGE, WH_PAGE]}
        initialSlug="executive-overview"
        fetcher={syntheticBatchedFetcher}
      />,
    );

    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(container.textContent).toContain('NYC SoHo Flagship');

    const whBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Warehouse & Inventory Operations'),
    );
    await clickElement(whBtn ?? null);
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    expect(container.textContent).toContain('Merino Wool Overcoat');
    await unmount();
  });
});
