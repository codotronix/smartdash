import { describe, expect, it } from 'vitest';
import {
  fetchBatchedComponentData,
  fetchGlobalElements,
  fetchPageStructure,
} from './mockConfigApi';
import { syntheticBatchedFetcher } from './syntheticFetcher';

describe('mockConfigApi & syntheticBatchedFetcher', () => {
  it('fetches global elements and page structure', async () => {
    const globals = await fetchGlobalElements();
    expect(globals.header.start).toBe('nav-exec');
    expect(globals.header.nav.length).toBeGreaterThan(0);

    const page = await fetchPageStructure('executive-overview');
    expect(page.slug).toBe('executive-overview');

    await expect(fetchPageStructure('non-existent')).rejects.toThrow('not found');
  });

  it('aborts in-flight requests when AbortSignal fires', async () => {
    const controller = new AbortController();
    const promise = fetchPageStructure('executive-overview', controller.signal);
    controller.abort();
    await expect(promise).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('filters batched component data to requested fields', async () => {
    const res = await fetchBatchedComponentData({
      api: '/api/v1/retail/executive',
      components: [
        {
          componentId: 'exec-q4-quota',
          templateId: 'progress-goal',
          fieldNames: ['quota'],
        },
      ],
    });
    expect(res['exec-q4-quota']).toHaveProperty('quota');
    expect(res['exec-q4-quota']).not.toHaveProperty('note');

    const syncRes = await syntheticBatchedFetcher({
      api: '/api/v1/retail/executive',
      components: [
        {
          componentId: 'exec-q4-quota',
          templateId: 'progress-goal',
          fieldNames: ['quota', 'note'],
        },
      ],
    });
    expect(syncRes['exec-q4-quota']).toHaveProperty('note');
  });
});
