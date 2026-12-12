/**
 * Inline CSS key:value override map supported on cards and individual fields.
 */
export type CardStyles = { [cssProperty: string]: string };

export type CardFieldType =
  | 'text'
  | 'number'
  | 'trend'
  | 'sparkline'
  | 'progress'
  | 'line-chart'
  | 'bar-chart'
  | 'donut-chart'
  | 'radial-chart'
  | 'ranked-list'
  | 'funnel'
  | 'heatmap'
  | 'scatter-chart'
  | 'table'
  | 'activity-feed'
  | 'health-status'
  | 'insight';

/**
 * Core field contract for every SmartDash card.
 */
export interface ICardField<
  TType extends CardFieldType = CardFieldType,
  TValue = string | number | object,
> {
  name: string;
  type: TType;
  value: TValue;
  styles?: CardStyles;
}

/**
 * Base card contract from which all 17+ analytics card templates derive.
 */
export interface IBaseCard<TField extends ICardField = ICardField> {
  id?: string;
  title: string;
  subtitle?: string;
  badge?: string;
  isCollapsible: boolean;
  defaultCollapsed?: boolean;
  isLoading?: boolean;
  error?: string;
  emptyMessage?: string;
  styles?: CardStyles;
  fields: TField[];
}

/* -------------------------------------------------------------------------- */
/* Field-Value Interfaces                                                     */
/* -------------------------------------------------------------------------- */

export interface INumberFieldValue {
  amount: number;
  formatted?: string;
  prefix?: string;
  suffix?: string;
  unit?: string;
  label?: string;
}

export type TrendDirection = 'up' | 'down' | 'flat';
export type SemanticTone = 'positive' | 'negative' | 'neutral' | 'warning' | 'info';

export interface ITrendFieldValue {
  delta: number;
  deltaFormatted?: string;
  direction: TrendDirection;
  tone?: SemanticTone;
  comparisonLabel?: string;
}

export interface ISparklinePoint {
  label: string;
  value: number;
}

export interface ISparklineFieldValue {
  points: ISparklinePoint[];
  color?: string;
  showArea?: boolean;
}

export interface IProgressFieldValue {
  current: number;
  target: number;
  unit?: string;
  formattedCurrent?: string;
  formattedTarget?: string;
  statusLabel?: string;
  tone?: SemanticTone;
}

export interface IChartSeries {
  key: string;
  label: string;
  color?: string;
}

export interface ILineChartPoint {
  label: string;
  [seriesKey: string]: string | number;
}

export interface ILineChartFieldValue {
  variant?: 'line' | 'area';
  series: IChartSeries[];
  data: ILineChartPoint[];
  yAxisUnit?: string;
  showGrid?: boolean;
  showLegend?: boolean;
}

export interface IBarChartFieldValue {
  layout?: 'vertical' | 'horizontal';
  mode?: 'grouped' | 'stacked';
  series: IChartSeries[];
  data: ILineChartPoint[];
  yAxisUnit?: string;
  showGrid?: boolean;
  showLegend?: boolean;
}

export interface ISparklineListItem {
  id: string;
  label: string;
  sublabel?: string;
  value: string | number;
  delta?: string;
  tone?: SemanticTone;
  points: ISparklinePoint[];
}

export interface IRankedListFieldValue {
  items: ISparklineListItem[];
  valueHeader?: string;
}

export interface IDonutSegment {
  name: string;
  value: number;
  formattedValue?: string;
  color?: string;
}

export interface IDonutChartFieldValue {
  segments: IDonutSegment[];
  centerLabel?: string;
  centerValue?: string;
  variant?: 'donut' | 'pie';
}

export interface IRadialChartFieldValue {
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  label: string;
  thresholds?: {
    warning: number;
    critical: number;
    invert?: boolean;
  };
}

export interface IRankedBreakdownItem {
  id: string;
  label: string;
  count: number;
  formattedCount?: string;
  percentage: number;
  color?: string;
}

export interface IRankedBreakdownFieldValue {
  items: IRankedBreakdownItem[];
  totalLabel?: string;
}

export interface IFunnelStep {
  id: string;
  label: string;
  count: number;
  formattedCount?: string;
  conversionFromPrevious?: number;
  conversionFromStart?: number;
}

export interface IFunnelFieldValue {
  steps: IFunnelStep[];
}

export interface IHeatmapCell {
  x: string;
  y: string;
  value: number;
  formattedValue?: string;
}

export interface IHeatmapFieldValue {
  xLabels: string[];
  yLabels: string[];
  cells: IHeatmapCell[];
  unit?: string;
  colorScale?: 'blue' | 'emerald' | 'amber';
}

export interface IScatterPoint {
  label: string;
  x: number;
  y: number;
  z?: number;
  group?: string;
}

export interface IScatterFieldValue {
  xLabel: string;
  yLabel: string;
  points: IScatterPoint[];
  showBubbles?: boolean;
}

export interface ITableColumn {
  key: string;
  label: string;
  align?: 'left' | 'right' | 'center';
  sortable?: boolean;
  isStatus?: boolean;
}

export type TableCellValue = string | number | { label: string; tone: SemanticTone };

export interface ITableFieldValue {
  columns: ITableColumn[];
  rows: Array<{ id: string } & Record<string, TableCellValue>>;
  maxRows?: number;
}

export interface IActivityEvent {
  id: string;
  actor: string;
  action: string;
  target?: string;
  timestamp: string;
  tone?: SemanticTone;
}

export interface IActivityFeedFieldValue {
  events: IActivityEvent[];
}

export type ServiceStatus = 'operational' | 'degraded' | 'outage';

export interface IHealthServiceItem {
  id: string;
  name: string;
  region?: string;
  status: ServiceStatus;
  uptimePercent: number;
  latencyMs: number;
}

export interface IHealthStatusFieldValue {
  services: IHealthServiceItem[];
}

export interface IInsightFieldValue {
  severity: 'info' | 'warning' | 'critical' | 'positive';
  headline: string;
  description: string;
  metricImpact?: string;
  actionLabel?: string;
}

/* -------------------------------------------------------------------------- */
/* Derived Card Interfaces (17 Templates)                                     */
/* -------------------------------------------------------------------------- */

export type KpiMetricField =
  | ICardField<'number', INumberFieldValue>
  | ICardField<'trend', ITrendFieldValue>
  | ICardField<'sparkline', ISparklineFieldValue>
  | ICardField<'text', string>;

export interface IKpiMetricCard extends IBaseCard<KpiMetricField> {}

export type MultiMetricField =
  | ICardField<'number', INumberFieldValue>
  | ICardField<'trend', ITrendFieldValue>;

export interface IMultiMetricCard extends IBaseCard<MultiMetricField> {
  columns?: 2 | 3 | 4;
}

export type ComparisonMetricField =
  | ICardField<'number', INumberFieldValue>
  | ICardField<'trend', ITrendFieldValue>
  | ICardField<'text', string>;

export interface IComparisonMetricCard extends IBaseCard<ComparisonMetricField> {}

export type ProgressGoalField =
  | ICardField<'progress', IProgressFieldValue>
  | ICardField<'text', string>;

export interface IProgressGoalCard extends IBaseCard<ProgressGoalField> {}

export type LineAreaChartField =
  | ICardField<'line-chart', ILineChartFieldValue>
  | ICardField<'number', INumberFieldValue>
  | ICardField<'trend', ITrendFieldValue>;

export interface ILineAreaChartCard extends IBaseCard<LineAreaChartField> {}

export type BarChartField =
  | ICardField<'bar-chart', IBarChartFieldValue>
  | ICardField<'number', INumberFieldValue>;

export interface IBarChartCard extends IBaseCard<BarChartField> {}

export type SparklineListField = ICardField<'ranked-list', IRankedListFieldValue>;

export interface ISparklineListCard extends IBaseCard<SparklineListField> {}

export type DonutPieChartField = ICardField<'donut-chart', IDonutChartFieldValue>;

export interface IDonutPieChartCard extends IBaseCard<DonutPieChartField> {}

export type RadialGaugeField =
  | ICardField<'radial-chart', IRadialChartFieldValue>
  | ICardField<'text', string>;

export interface IRadialGaugeCard extends IBaseCard<RadialGaugeField> {}

export type RankedBreakdownField = ICardField<'ranked-list', IRankedBreakdownFieldValue>;

export interface IRankedBreakdownCard extends IBaseCard<RankedBreakdownField> {}

export type FunnelCardField = ICardField<'funnel', IFunnelFieldValue>;

export interface IFunnelCard extends IBaseCard<FunnelCardField> {}

export type HeatmapMatrixField = ICardField<'heatmap', IHeatmapFieldValue>;

export interface IHeatmapMatrixCard extends IBaseCard<HeatmapMatrixField> {}

export type ScatterBubbleField = ICardField<'scatter-chart', IScatterFieldValue>;

export interface IScatterBubbleCard extends IBaseCard<ScatterBubbleField> {}

export type DataTableCardField = ICardField<'table', ITableFieldValue>;

export interface IDataTableCard extends IBaseCard<DataTableCardField> {}

export type ActivityFeedCardField = ICardField<'activity-feed', IActivityFeedFieldValue>;

export interface IActivityFeedCard extends IBaseCard<ActivityFeedCardField> {}

export type SystemHealthCardField = ICardField<'health-status', IHealthStatusFieldValue>;

export interface ISystemHealthCard extends IBaseCard<SystemHealthCardField> {}

export type InsightCalloutCardField = ICardField<'insight', IInsightFieldValue>;

export interface IInsightCalloutCard extends IBaseCard<InsightCalloutCardField> {
  onAction?: () => void;
}
