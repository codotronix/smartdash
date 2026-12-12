import preview from '../../../.storybook/preview';
import { KpiMetricCard } from './KpiMetricCard';

const meta = preview.meta({
  component: KpiMetricCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-sm">
        <Story />
      </div>
    ),
  ],
});

export const MonthlyRecurringRevenue = meta.story({
  args: {
    title: 'Monthly Recurring Revenue',
    subtitle: 'Net MRR across active subscriptions',
    badge: 'USD',
    isCollapsible: true,
    fields: [
      {
        name: 'mrr',
        type: 'number',
        value: { amount: 142850, prefix: '$', formatted: '$142,850' },
      },
      {
        name: 'mrrTrend',
        type: 'trend',
        value: {
          delta: 12.4,
          direction: 'up',
          tone: 'positive',
          comparisonLabel: 'vs. last 30 days',
        },
      },
      {
        name: 'mrrSparkline',
        type: 'sparkline',
        value: {
          color: 'var(--sd-positive)',
          points: [
            { label: 'W1', value: 118 },
            { label: 'W2', value: 121 },
            { label: 'W3', value: 125 },
            { label: 'W4', value: 124 },
            { label: 'W5', value: 132 },
            { label: 'W6', value: 138 },
            { label: 'W7', value: 142.8 },
          ],
        },
      },
    ],
  },
});

export const ApiLatencyInvertedTrend = meta.story({
  args: {
    title: 'P95 API Latency',
    subtitle: 'Gateway edge response time',
    badge: 'ms',
    isCollapsible: false,
    fields: [
      {
        name: 'latency',
        type: 'number',
        value: { amount: 84, suffix: ' ms' },
      },
      {
        name: 'latencyTrend',
        type: 'trend',
        value: {
          delta: -18.2,
          direction: 'down',
          tone: 'positive',
          comparisonLabel: 'faster than last week',
        },
      },
      {
        name: 'latencySparkline',
        type: 'sparkline',
        value: {
          color: 'var(--sd-chart-2)',
          points: [
            { label: 'Mon', value: 112 },
            { label: 'Tue', value: 105 },
            { label: 'Wed', value: 98 },
            { label: 'Thu', value: 94 },
            { label: 'Fri', value: 89 },
            { label: 'Sat', value: 86 },
            { label: 'Sun', value: 84 },
          ],
        },
      },
      {
        name: 'footnote',
        type: 'text',
        value: 'SLA target: < 120 ms',
      },
    ],
  },
});

export const ChurnAlert = meta.story({
  args: {
    title: 'Logo Churn Rate',
    subtitle: 'Trailing 30-day cancellations',
    isCollapsible: true,
    fields: [
      {
        name: 'churn',
        type: 'number',
        value: { amount: 3.8, suffix: '%' },
        styles: { color: 'var(--sd-negative)' },
      },
      {
        name: 'churnTrend',
        type: 'trend',
        value: {
          delta: 0.9,
          direction: 'up',
          tone: 'negative',
          comparisonLabel: 'above 3.0% threshold',
        },
      },
    ],
  },
});
