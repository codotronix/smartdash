import preview from '../../../.storybook/preview';
import { MultiMetricCard } from './MultiMetricCard';

const meta = preview.meta({
  component: MultiMetricCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-3xl">
        <Story />
      </div>
    ),
  ],
});

export const ExecutiveSummaryStrip = meta.story({
  args: {
    title: 'Revenue & Growth Overview',
    subtitle: 'Consolidated billing metrics (last 30 days)',
    badge: 'Q4',
    isCollapsible: true,
    columns: 4,
    fields: [
      {
        name: 'arr',
        type: 'number',
        value: { label: 'Annual Run Rate', amount: 1714200, formatted: '$1.71M' },
      },
      {
        name: 'arrTrend',
        type: 'trend',
        value: { delta: 14.2, direction: 'up', tone: 'positive' },
      },
      {
        name: 'customers',
        type: 'number',
        value: { label: 'Paying Accounts', amount: 1284 },
      },
      {
        name: 'customersTrend',
        type: 'trend',
        value: { delta: 6.1, direction: 'up', tone: 'positive' },
      },
      {
        name: 'arpu',
        type: 'number',
        value: { label: 'Avg Revenue / User', amount: 111.25, prefix: '$' },
      },
      {
        name: 'arpuTrend',
        type: 'trend',
        value: { delta: 2.3, direction: 'up', tone: 'positive' },
      },
      {
        name: 'refundRate',
        type: 'number',
        value: { label: 'Refund Rate', amount: 0.42, suffix: '%' },
      },
      {
        name: 'refundRateTrend',
        type: 'trend',
        value: { delta: -0.15, direction: 'down', tone: 'positive' },
      },
    ],
  },
});

export const TwoColumnTelemetry = meta.story({
  args: {
    title: 'Checkout Health',
    subtitle: 'Payment gateway throughput',
    isCollapsible: false,
    columns: 2,
    fields: [
      {
        name: 'authRate',
        type: 'number',
        value: { label: 'Authorization Rate', amount: 98.4, suffix: '%' },
      },
      {
        name: 'authRateTrend',
        type: 'trend',
        value: { delta: 0.4, direction: 'up', tone: 'positive' },
      },
      {
        name: 'disputes',
        type: 'number',
        value: { label: 'Open Disputes', amount: 19 },
      },
      {
        name: 'disputesTrend',
        type: 'trend',
        value: { delta: 11.8, direction: 'up', tone: 'negative' },
      },
    ],
  },
});
