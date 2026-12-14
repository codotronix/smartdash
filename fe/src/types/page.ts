import type { IBaseCard, ICardField } from './card';
import type { DateRangeKey } from './global';

export type CardTemplateId =
  | 'kpi-metric'
  | 'multi-metric'
  | 'comparison-metric'
  | 'progress-goal'
  | 'line-area-chart'
  | 'bar-chart'
  | 'sparkline-list'
  | 'donut-chart'
  | 'radial-gauge'
  | 'ranked-breakdown'
  | 'funnel'
  | 'heatmap'
  | 'scatter-chart'
  | 'data-table'
  | 'activity-feed'
  | 'system-health'
  | 'insight-callout';

/**
 * Viewport range key in `[min]:[max]` px format, e.g. `:400`, `400:900`, `900:1200`, `1200:`.
 */
export type ViewportRangeKey = `${number | ''}:${number | ''}`;

/**
 * A concrete card-template instance placed on a page.
 * Extends IBaseCard with templateId, default/injected field values, and an API endpoint.
 */
export interface IComponent<TField extends ICardField = ICardField> extends IBaseCard<TField> {
  id: string;
  templateId: CardTemplateId;
  /**
   * Keyed by field `name` (from `fields`). Holds initial defaults until populated by API calls.
   */
  values: Record<string, unknown>;
  /**
   * Endpoint URL used by the Page Data Orchestrator to batch-fetch field values.
   */
  api: string;
  /**
   * Optional multi-column hint for templates like `multi-metric`.
   */
  columns?: 2 | 3 | 4;
}

/**
 * A horizontal section of a page containing 1..N components with relative width ratios.
 */
export interface IPageRow {
  id: string;
  title?: string;
  subtitle?: string;
  componentIds: string[];
  /**
   * Colon-separated relative column weights, e.g. '1:2:1' or '1:1:1:1'.
   */
  flexWidthRatio: string;
  gap?: 'sm' | 'md' | 'lg';
  isCollapsible?: boolean;
  defaultCollapsed?: boolean;
}

/**
 * A vertical arrangement of PageRows for a specific viewport range.
 */
export interface IPageLayout {
  id: string;
  name?: string;
  rowIds: string[];
}

/**
 * Top-level multipage dashboard page schema.
 */
export interface IPage {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  badge?: string;
  compositions: Record<string, string>;
  layouts: Record<string, IPageLayout>;
  rows: Record<string, IPageRow>;
  components: Record<string, IComponent>;
}

export interface IRetailFilterParams {
  dateRange: DateRangeKey;
  countryCode?: string | null;
  storeId?: string | null;
  refreshNonce?: number;
}

/**
 * Batched API request payload sent by the Page Data Orchestrator per unique `api` URL.
 */
export interface IBatchedComponentRequest {
  api: string;
  dateRange?: DateRangeKey;
  countryCode?: string | null;
  storeId?: string | null;
  components: Array<{
    componentId: string;
    templateId: CardTemplateId;
    fieldNames: string[];
  }>;
}

/**
 * Batched API response map: componentId -> { [fieldName]: fieldValue }.
 */
export type BatchedComponentResponse = Record<string, Record<string, unknown>>;
