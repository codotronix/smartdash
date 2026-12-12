import preview from '../../../.storybook/preview';
import { RadialGaugeCard } from './RadialGaugeCard';

const meta = preview.meta({
  component: RadialGaugeCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-xs">
        <Story />
      </div>
    ),
  ],
});

export const SlaComplianceHealthy = meta.story({
  args: {
    title: 'SLA Uptime Compliance',
    subtitle: 'Rolling 30-day availability',
    isCollapsible: true,
    fields: [
      {
        name: 'sla',
        type: 'radial-chart',
        value: {
          value: 99.94,
          min: 95,
          max: 100,
          unit: '%',
          label: 'Availability',
          thresholds: { warning: 99.5, critical: 99.0, invert: true },
        },
      },
      {
        name: 'note',
        type: 'text',
        value: 'Target: 99.90% monthly SLA',
      },
    ],
  },
});

export const CpuUtilizationWarning = meta.story({
  args: {
    title: 'Cluster CPU Load',
    subtitle: 'prod-us-east-1',
    isCollapsible: false,
    fields: [
      {
        name: 'cpu',
        type: 'radial-chart',
        value: {
          value: 82,
          min: 0,
          max: 100,
          unit: '%',
          label: 'Utilization',
          thresholds: { warning: 75, critical: 90, invert: false },
        },
      },
    ],
  },
});
