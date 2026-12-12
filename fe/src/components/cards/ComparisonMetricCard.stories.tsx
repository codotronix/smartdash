import preview from '../../../.storybook/preview';
import { ComparisonMetricCard } from './ComparisonMetricCard';

const meta = preview.meta({
  component: ComparisonMetricCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md">
        <Story />
      </div>
    ),
  ],
});

export const PeriodOverPeriod = meta.story({
  args: {
    title: 'Weekly Active Users',
    subtitle: 'This week vs. prior week',
    badge: 'PoP',
    isCollapsible: true,
    fields: [
      {
        name: 'current',
        type: 'number',
        value: { label: 'This Week', amount: 48920, formatted: '48,920' },
      },
      {
        name: 'previous',
        type: 'number',
        value: { label: 'Last Week', amount: 42150, formatted: '42,150' },
      },
      {
        name: 'variance',
        type: 'trend',
        value: {
          delta: 16.06,
          direction: 'up',
          tone: 'positive',
          comparisonLabel: '+6,770 net users',
        },
      },
    ],
  },
});

export const AbExperimentVariant = meta.story({
  args: {
    title: 'Checkout Conversion (Experiment #42)',
    subtitle: 'Single-page vs. multi-step flow',
    badge: '99% sig.',
    isCollapsible: false,
    fields: [
      {
        name: 'variantB',
        type: 'number',
        value: { label: 'Variant B (New)', amount: 4.85, suffix: '%' },
      },
      {
        name: 'control',
        type: 'number',
        value: { label: 'Control (A)', amount: 4.12, suffix: '%' },
      },
      {
        name: 'lift',
        type: 'trend',
        value: {
          delta: 17.7,
          direction: 'up',
          tone: 'positive',
          comparisonLabel: 'relative lift',
        },
      },
      {
        name: 'sample',
        type: 'text',
        value: 'n = 24,500 sessions',
      },
    ],
  },
});
