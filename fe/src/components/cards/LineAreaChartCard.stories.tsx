import preview from '../../../.storybook/preview';
import { LineAreaChartCard } from './LineAreaChartCard';

const meta = preview.meta({
  component: LineAreaChartCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-2xl">
        <Story />
      </div>
    ),
  ],
});

export const TrafficAreaChart = meta.story({
  args: {
    title: 'Daily Active Users & Sessions',
    subtitle: 'Web and mobile telemetry over 7 days',
    badge: '7D',
    isCollapsible: true,
    fields: [
      {
        name: 'totalDau',
        type: 'number',
        value: { amount: 24680, formatted: '24,680 avg DAU' },
      },
      {
        name: 'dauTrend',
        type: 'trend',
        value: { delta: 9.4, direction: 'up', tone: 'positive', comparisonLabel: 'vs. prior 7d' },
      },
      {
        name: 'trafficSeries',
        type: 'line-chart',
        value: {
          variant: 'area',
          showLegend: true,
          series: [
            { key: 'sessions', label: 'Sessions' },
            { key: 'users', label: 'Unique Users' },
          ],
          data: [
            { label: 'Mon', sessions: 31200, users: 21400 },
            { label: 'Tue', sessions: 33800, users: 22900 },
            { label: 'Wed', sessions: 35400, users: 24100 },
            { label: 'Thu', sessions: 34900, users: 23700 },
            { label: 'Fri', sessions: 38200, users: 26300 },
            { label: 'Sat', sessions: 29400, users: 20100 },
            { label: 'Sun', sessions: 31900, users: 22400 },
          ],
        },
      },
    ],
  },
});

export const MultiLineLatencyComparison = meta.story({
  args: {
    title: 'API Latency Percentiles',
    subtitle: 'p50 vs. p95 vs. p99 (ms)',
    isCollapsible: true,
    fields: [
      {
        name: 'latencyChart',
        type: 'line-chart',
        value: {
          variant: 'line',
          yAxisUnit: 'ms',
          showLegend: true,
          series: [
            { key: 'p50', label: 'p50', color: 'var(--sd-chart-3)' },
            { key: 'p95', label: 'p95', color: 'var(--sd-chart-1)' },
            { key: 'p99', label: 'p99', color: 'var(--sd-chart-5)' },
          ],
          data: [
            { label: '00:00', p50: 22, p95: 68, p99: 145 },
            { label: '04:00', p50: 19, p95: 61, p99: 130 },
            { label: '08:00', p50: 28, p95: 84, p99: 192 },
            { label: '12:00', p50: 34, p95: 96, p99: 215 },
            { label: '16:00', p50: 31, p95: 89, p99: 188 },
            { label: '20:00', p50: 25, p95: 74, p99: 156 },
          ],
        },
      },
    ],
  },
});
