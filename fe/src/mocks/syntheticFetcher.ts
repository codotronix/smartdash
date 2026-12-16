import apiResponses from '../../../synthetic-data/api-responses.json';
import type { BatchedComponentResponse } from '../types/page';
import type { BatchedDataFetcher } from '../utils/batchDataResolver';

const responsesMap = apiResponses as unknown as Record<string, BatchedComponentResponse>;

/**
 * Phase 2 synthetic batched data fetcher.
 * Simulates a single batched POST per unique `api` URL by returning only the
 * requested componentIds and fieldNames from `synthetic-data/api-responses.json`.
 */
export const syntheticBatchedFetcher: BatchedDataFetcher = async (request) => {
  const endpointData = responsesMap[request.api] ?? {};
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
};
