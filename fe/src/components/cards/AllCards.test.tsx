import { describe, expect, it, vi } from 'vitest';
import { clickElement, renderElement } from '../../test/renderHelper';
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
} from './index';

describe('All 17 Card Templates', () => {
  it('renders KPI & Metric cards (1-4)', async () => {
    const { container, unmount } = await renderElement(
      <div>
        <KpiMetricCard
          title="KPI"
          isCollapsible={false}
          fields={[
            { name: 'n', type: 'number', value: { amount: 1200, prefix: '$', unit: 'USD' } },
            { name: 't', type: 'trend', value: { delta: 10, direction: 'up', tone: 'positive' } },
            { name: 's', type: 'sparkline', value: { points: [{ label: '1', value: 10 }, { label: '2', value: 20 }] } },
            { name: 'txt', type: 'text', value: 'Target met' },
          ]}
        />
        <MultiMetricCard
          title="Multi"
          isCollapsible={false}
          columns={2}
          fields={[
            { name: 'a', type: 'number', value: { label: 'A', amount: 50 } },
            { name: 'aTrend', type: 'trend', value: { delta: 5, direction: 'up' } },
            { name: 'b', type: 'number', value: { label: 'B', amount: 75 } },
          ]}
        />
        <ComparisonMetricCard
          title="Compare"
          isCollapsible={false}
          fields={[
            { name: 'c', type: 'number', value: { label: 'Now', amount: 100 } },
            { name: 'p', type: 'number', value: { label: 'Prev', amount: 80 } },
            { name: 't', type: 'trend', value: { delta: 25, direction: 'up' } },
            { name: 'n', type: 'text', value: 'n=500' },
          ]}
        />
        <ProgressGoalCard
          title="Goal"
          isCollapsible={false}
          fields={[
            { name: 'p', type: 'progress', value: { current: 80, target: 100, unit: '%', statusLabel: 'Good', tone: 'positive' } },
            { name: 'n', type: 'text', value: '10d left' },
          ]}
        />
      </div>,
    );

    expect(container.textContent).toContain('$1,200');
    expect(container.textContent).toContain('Target met');
    expect(container.textContent).toContain('80.0%');
    await unmount();
  });

  it('renders Trend & Distribution cards (5-10)', async () => {
    const { container, unmount } = await renderElement(
      <div>
        <LineAreaChartCard
          title="Line"
          isCollapsible={false}
          fields={[
            { name: 'n', type: 'number', value: { amount: 500 } },
            {
              name: 'lc',
              type: 'line-chart',
              value: {
                variant: 'line',
                series: [{ key: 'v', label: 'Visits' }],
                data: [{ label: 'Mon', v: 10 }, { label: 'Tue', v: 20 }],
              },
            },
          ]}
        />
        <BarChartCard
          title="Bar"
          isCollapsible={false}
          fields={[
            {
              name: 'bc',
              type: 'bar-chart',
              value: {
                layout: 'horizontal',
                mode: 'grouped',
                series: [{ key: 'v', label: 'Sales' }],
                data: [{ label: 'Q1', v: 40 }],
              },
            },
          ]}
        />
        <SparklineListCard
          title="SparkList"
          isCollapsible={false}
          fields={[
            {
              name: 'rl',
              type: 'ranked-list',
              value: {
                valueHeader: 'Rev',
                items: [
                  {
                    id: '1',
                    label: 'Store A',
                    value: '$100',
                    delta: '+5%',
                    tone: 'positive',
                    points: [{ label: '1', value: 1 }, { label: '2', value: 2 }],
                  },
                ],
              },
            },
          ]}
        />
        <DonutPieChartCard
          title="Donut"
          isCollapsible={false}
          fields={[
            {
              name: 'dc',
              type: 'donut-chart',
              value: {
                variant: 'donut',
                centerValue: '100',
                centerLabel: 'Total',
                segments: [{ name: 'A', value: 60 }, { name: 'B', value: 40 }],
              },
            },
          ]}
        />
        <RadialGaugeCard
          title="Gauge"
          isCollapsible={false}
          fields={[
            {
              name: 'rg',
              type: 'radial-chart',
              value: { value: 92, label: 'Load', thresholds: { warning: 75, critical: 90 } },
            },
            { name: 'txt', type: 'text', value: 'High load' },
          ]}
        />
        <RankedBreakdownCard
          title="Ranked"
          isCollapsible={false}
          fields={[
            {
              name: 'rb',
              type: 'ranked-list',
              value: {
                totalLabel: 'Total: 100',
                items: [{ id: '1', label: 'Google', count: 60, percentage: 60 }],
              },
            },
          ]}
        />
      </div>,
    );

    expect(container.textContent).toContain('Store A');
    expect(container.textContent).toContain('High load');
    expect(container.textContent).toContain('Google');
    await unmount();
  });

  it('renders Funnel, Matrix, Scatter, Table, Activity, Health & Insight cards (11-17)', async () => {
    const onAction = vi.fn();
    const { container, unmount } = await renderElement(
      <div>
        <FunnelCard
          title="Funnel"
          isCollapsible={false}
          fields={[
            {
              name: 'f',
              type: 'funnel',
              value: {
                steps: [
                  { id: '1', label: 'Visit', count: 100 },
                  { id: '2', label: 'Buy', count: 25 },
                ],
              },
            },
          ]}
        />
        <HeatmapMatrixCard
          title="Heatmap"
          isCollapsible={false}
          fields={[
            {
              name: 'h',
              type: 'heatmap',
              value: {
                xLabels: ['10am'],
                yLabels: ['Mon'],
                cells: [{ x: '10am', y: 'Mon', value: 50 }],
                unit: '%',
              },
            },
          ]}
        />
        <ScatterBubbleCard
          title="Scatter"
          isCollapsible={false}
          fields={[
            {
              name: 'sc',
              type: 'scatter-chart',
              value: {
                xLabel: 'X',
                yLabel: 'Y',
                points: [{ label: 'P1', x: 10, y: 20, z: 30, group: 'G1' }],
              },
            },
          ]}
        />
        <DataTableCard
          title="Table"
          isCollapsible={false}
          fields={[
            {
              name: 'tb',
              type: 'table',
              value: {
                columns: [
                  { key: 'name', label: 'Name', sortable: true },
                  { key: 'qty', label: 'Qty', align: 'right', sortable: true },
                  { key: 'st', label: 'Status', align: 'right' },
                ],
                rows: [
                  { id: '1', name: 'Beta', qty: 10, st: { label: 'OK', tone: 'positive' } },
                  { id: '2', name: 'Alpha', qty: 30, st: { label: 'Warn', tone: 'warning' } },
                ],
              },
            },
          ]}
        />
        <ActivityFeedCard
          title="Feed"
          isCollapsible={false}
          fields={[
            {
              name: 'af',
              type: 'activity-feed',
              value: {
                events: [{ id: '1', actor: 'Bot', action: 'deployed', target: 'v1', timestamp: '1m', tone: 'info' }],
              },
            },
          ]}
        />
        <SystemHealthCard
          title="Health"
          isCollapsible={false}
          fields={[
            {
              name: 'sh',
              type: 'health-status',
              value: {
                services: [{ id: '1', name: 'API', region: 'us', status: 'operational', uptimePercent: 99.9, latencyMs: 25 }],
              },
            },
          ]}
        />
        <InsightCalloutCard
          title="Insight"
          isCollapsible={false}
          onAction={onAction}
          fields={[
            {
              name: 'in',
              type: 'insight',
              value: {
                severity: 'warning',
                headline: 'Stock low',
                description: 'Restock soon',
                metricImpact: '-5%',
                actionLabel: 'Act Now',
              },
            },
          ]}
        />
      </div>,
    );

    expect(container.textContent).toContain('Visit');
    expect(container.textContent).toContain('50%');
    expect(container.textContent).toContain('Operational');

    // Test DataTableCard sorting click
    const qtyBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Qty'),
    );
    await clickElement(qtyBtn ?? null);
    await clickElement(qtyBtn ?? null);

    // Test InsightCalloutCard CTA click
    const actBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Act Now'),
    );
    await clickElement(actBtn ?? null);
    expect(onAction).toHaveBeenCalledTimes(1);

    await unmount();
  });
});
