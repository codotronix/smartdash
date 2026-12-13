import globalElementsJson from '../../../synthetic-data/global-elements.json';
import executiveOverviewJson from '../../../synthetic-data/pages/executive-overview.json';
import storeIntelligenceJson from '../../../synthetic-data/pages/store-intelligence.json';
import ecommerceFunnelJson from '../../../synthetic-data/pages/ecommerce-funnel.json';
import warehouseInventoryJson from '../../../synthetic-data/pages/warehouse-inventory.json';
import apiResponsesJson from '../../../synthetic-data/api-responses.json';
import type { IGlobalElements } from '../types/global';
import type { BatchedComponentResponse, IBatchedComponentRequest, IPage } from '../types/page';

const PAGE_MAP: Record<string, IPage> = {
  'executive-overview': executiveOverviewJson as unknown as IPage,
  'store-intelligence': storeIntelligenceJson as unknown as IPage,
  'ecommerce-funnel': ecommerceFunnelJson as unknown as IPage,
  'warehouse-inventory': warehouseInventoryJson as unknown as IPage,
};

const API_RESPONSES = apiResponsesJson as Record<string, BatchedComponentResponse>;

function delayWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    const timer = window.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    const onAbort = () => {
      window.clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    };

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/**
 * Call 1: Fetch GlobalElements (header, footer, user).
 */
export async function fetchGlobalElements(signal?: AbortSignal): Promise<IGlobalElements> {
  await delayWithAbort(120, signal);
  return globalElementsJson as unknown as IGlobalElements;
}

/**
 * Call 2: Fetch IPage structure JSON by pageId.
 */
export async function fetchPageStructure(
  pageId: string,
  signal?: AbortSignal,
): Promise<IPage> {
  await delayWithAbort(140, signal);
  const page = PAGE_MAP[pageId];
  if (!page) {
    throw new Error(`Page "${pageId}" not found.`);
  }
  return page;
}

/**
 * Call 3: Batched component data fetcher per unique `api` URL with AbortSignal support.
 */
export async function fetchBatchedComponentData(
  request: IBatchedComponentRequest,
  signal?: AbortSignal,
): Promise<BatchedComponentResponse> {
  await delayWithAbort(240, signal);
  const endpointData = API_RESPONSES[request.api] ?? {};
  const result: BatchedComponentResponse = {};

  for (const item of request.components) {
    const componentData = endpointData[item.componentId];
    if (!componentData) continue;

    const filteredFields: Record<string, unknown> = {};
    for (const fieldName of item.fieldNames) {
      if (Object.prototype.hasOwnProperty.call(componentData, fieldName)) {
        filteredFields[fieldName] = componentData[fieldName];
      }
    }
    result[item.componentId] = filteredFields;
  }

  return result;
}
