import type {
  BatchedComponentResponse,
  IBatchedComponentRequest,
  IComponent,
  IPage,
  IRetailFilterParams,
} from '../types/page';

export type BatchedDataFetcher = (
  request: IBatchedComponentRequest,
  signal?: AbortSignal,
) => Promise<BatchedComponentResponse>;

/**
 * Groups all components on an IPage by their unique `api` URL so the frontend
 * makes 1 batched request per unique endpoint instead of N individual card requests.
 */
export function buildBatchedRequests(
  page: IPage,
  filters?: IRetailFilterParams,
): IBatchedComponentRequest[] {
  const byApi = new Map<string, IBatchedComponentRequest['components']>();

  for (const component of Object.values(page.components)) {
    if (!component.api) continue;
    const list = byApi.get(component.api) ?? [];
    list.push({
      componentId: component.id,
      templateId: component.templateId,
      fieldNames: component.fields.map((f) => f.name),
    });
    byApi.set(component.api, list);
  }

  return Array.from(byApi.entries()).map(([api, components]) => ({
    api,
    dateRange: filters?.dateRange,
    countryCode: filters?.countryCode ?? null,
    storeId: filters?.storeId ?? null,
    components,
  }));
}

/**
 * Executes all batched API requests in parallel (respecting AbortSignal) and injects
 * the returned values into each component's `values` map.
 */
export async function batchResolvePageData(
  page: IPage,
  fetcher: BatchedDataFetcher,
  signal?: AbortSignal,
  filters?: IRetailFilterParams,
): Promise<Record<string, IComponent>> {
  const requests = buildBatchedRequests(page, filters);
  const responses = await Promise.all(requests.map((req) => fetcher(req, signal)));

  if (signal?.aborted) {
    throw new DOMException('Aborted', 'AbortError');
  }

  const mergedByComponentId: BatchedComponentResponse = {};
  for (const res of responses) {
    Object.assign(mergedByComponentId, res);
  }

  const nextComponents: Record<string, IComponent> = {};
  for (const [id, comp] of Object.entries(page.components)) {
    const incomingValues = mergedByComponentId[id];
    nextComponents[id] = incomingValues
      ? {
          ...comp,
          isLoading: false,
          values: {
            ...comp.values,
            ...incomingValues,
          },
        }
      : { ...comp, isLoading: false };
  }

  return nextComponents;
}
