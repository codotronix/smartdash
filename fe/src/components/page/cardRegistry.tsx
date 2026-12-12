import type React from 'react';
import type { CardTemplateId } from '../../types/page';
import {
  ActivityFeedCard,
  BarChartCard,
  ComparisonMetricCard,
  DataTableCard,
  DonutPieChartCard,
  FunnelCard,
  HeatmapMatrixCard,
  InsightCalloutCard,
  KpiMetricCard,
  LineAreaChartCard,
  MultiMetricCard,
  ProgressGoalCard,
  RadialGaugeCard,
  RankedBreakdownCard,
  ScatterBubbleCard,
  SparklineListCard,
  SystemHealthCard,
} from '../cards';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const CARD_REGISTRY: Record<CardTemplateId, React.ComponentType<any>> = {
  'kpi-metric': KpiMetricCard,
  'multi-metric': MultiMetricCard,
  'comparison-metric': ComparisonMetricCard,
  'progress-goal': ProgressGoalCard,
  'line-area-chart': LineAreaChartCard,
  'bar-chart': BarChartCard,
  'sparkline-list': SparklineListCard,
  'donut-chart': DonutPieChartCard,
  'radial-gauge': RadialGaugeCard,
  'ranked-breakdown': RankedBreakdownCard,
  funnel: FunnelCard,
  heatmap: HeatmapMatrixCard,
  'scatter-chart': ScatterBubbleCard,
  'data-table': DataTableCard,
  'activity-feed': ActivityFeedCard,
  'system-health': SystemHealthCard,
  'insight-callout': InsightCalloutCard,
};
