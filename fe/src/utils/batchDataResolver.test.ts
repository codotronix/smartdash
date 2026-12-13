import { describe, expect, it, vi } from 'vitest';
import { batchResolvePageData, buildBatchedRequests, type BatchedDataFetcher } from './batchDataResolver';
import type { BatchedComponentResponse, IPage } from '../types/page';

const SAMPLE_PAGE: IPage = {
  id: 'p1',
  slug: 'p1',
  title: 'Sample',
  compositions: { '0:': 'l1' },
  layouts: { l1: { id: 'l1', rowIds: ['r1'] } },
  rows: { r1: { id: 'r1', componentIds: ['c1', 'c2', 'c3'], flexWidthRatio: '1:1:1' } },
  components: {
    c1: {
      id: 'c1',
      templateId: 'kpi-metric',
      title: 'C1',
      isCollapsible: false,
      api: '/api/a',
      values: { metric: { amount: 1 } },
      fields: [{ name: 'metric', type: 'number', value: { amount: 0 } }],
    },
    c2: {
      id: 'c2',
      templateId: 'kpi-metric',
      title: 'C2',
      isCollapsible: false,
      api: '/api/a',
      values: {},
      fields: [{ name: 'other', type: 'number', value: { amount: 0 } }],
    },
    c3: {
      id: 'c3',
      templateId: 'kpi-metric',
      title: 'C3',
      isCollapsible: false,
      api: '/api/b',
      values: {},
      fields: [{ name: 'bField', type: 'text', value: '' }],
    },
  },
};

describe('batchDataResolver', () => {
  it('groups components by unique api URL', () => {
    const requests = buildBatchedRequests(SAMPLE_PAGE);
    expect(requests).toHaveLength(2);
    expect(requests[0].api).toBe('/api/a');
    expect(requests[0].components.map((c) => c.componentId)).toEqual(['c1', 'c2']);
    expect(requests[1].api).toBe('/api/b');
  });

  it('merges fetched values into component.values and clears isLoading', async () => {
    const fetcher = vi.fn<BatchedDataFetcher>(async (req): Promise<BatchedComponentResponse> => {
      if (req.api === '/api/a') {
        return { c1: { metric: { amount: 99 } } };
      }
      return { c3: { bField: 'updated' } };
    });

    const resolved = await batchResolvePageData(SAMPLE_PAGE, fetcher);
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(resolved.c1.values.metric).toEqual({ amount: 99 });
    expect(resolved.c1.isLoading).toBe(false);
    expect(resolved.c2.isLoading).toBe(false);
    expect(resolved.c3.values.bField).toBe('updated');
  });

  it('throws AbortError when signal is aborted', async () => {
    const controller = new AbortController();
    controller.abort();
    const fetcher = vi.fn(async () => ({}));
    await expect(batchResolvePageData(SAMPLE_PAGE, fetcher, controller.signal)).rejects.toThrow(
      'Aborted',
    );
  });
});
