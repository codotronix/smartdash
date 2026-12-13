import type { IGlobalElements } from '../types/global';
import type { BatchedComponentResponse, IBatchedComponentRequest, IPage } from '../types/page';

async function fetchJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Request failed (${response.status}): ${url}`);
  }

  return (await response.json()) as T;
}

/**
 * Call 1: Fetch GlobalElements (header, footer, user) via real HTTP fetch.
 */
export async function fetchGlobalElements(signal?: AbortSignal): Promise<IGlobalElements> {
  return fetchJson<IGlobalElements>('./mock-api/global-elements.json', signal);
}

/**
 * Call 2: Fetch IPage structure JSON by pageId via real HTTP fetch.
 */
export async function fetchPageStructure(
  pageId: string,
  signal?: AbortSignal,
): Promise<IPage> {
  try {
    return await fetchJson<IPage>(
      `./mock-api/pages/${encodeURIComponent(pageId)}.json`,
      signal,
    );
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new Error(`Page "${pageId}" not found.`);
  }
}

/**
 * Call 3: Batched component data fetcher per unique `api` URL via real HTTP fetch.
 * Includes `?endpoint=...` query param so each batched call is clearly visible in DevTools.
 */
export async function fetchBatchedComponentData(
  request: IBatchedComponentRequest,
  signal?: AbortSignal,
): Promise<BatchedComponentResponse> {
  const allResponses = await fetchJson<Record<string, BatchedComponentResponse>>(
    `./mock-api/api-responses.json?endpoint=${encodeURIComponent(request.api)}`,
    signal,
  );

  const endpointData = allResponses[request.api] ?? {};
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
