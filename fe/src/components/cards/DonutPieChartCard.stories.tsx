import preview from '../../../.storybook/preview';
import { DonutPieChartCard } from './DonutPieChartCard';

const meta = preview.meta({
  component: DonutPieChartCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-lg">
        <Story />
      </div>
    ),
  ],
});

export const TrafficByDevice = meta.story({
  args: {
    title: 'Sessions by Device',
    subtitle: 'Last 30 days',
    isCollapsible: true,
    fields: [
      {
        name: 'devices',
        type: 'donut-chart',
        value: {
          variant: 'donut',
          centerValue: '128.4K',
          centerLabel: 'Sessions',
          segments: [
            { name: 'Desktop', value: 74200, formattedValue: '74.2K' },
            { name: 'Mobile', value: 42100, formattedValue: '42.1K' },
            { name: 'Tablet', value: 8900, formattedValue: '8.9K' },
            { name: 'Other', value: 3200, formattedValue: '3.2K' },
          ],
        },
      },
    ],
  },
});

export const CloudSpendPie = meta.story({
  args: {
    title: 'Cloud Infrastructure Spend',
    subtitle: 'Monthly cost allocation',
    badge: 'Pie',
    isCollapsible: false,
    fields: [
      {
        name: 'cloudSpend',
        type: 'donut-chart',
        value: {
          variant: 'pie',
          segments: [
            { name: 'Compute (EKS)', value: 18400, formattedValue: '$18,400' },
            { name: 'Database (RDS)', value: 9200, formattedValue: '$9,200' },
            { name: 'Storage & CDN', value: 4100, formattedValue: '$4,100' },
            { name: 'Observability', value: 2600, formattedValue: '$2,600' },
          ],
        },
      },
    ],
  },
});
