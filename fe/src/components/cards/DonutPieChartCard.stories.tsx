import { expect } from 'storybook/test';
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

export const RevenueByChannelLongLabels = meta.story({
  args: {
    title: 'Revenue by Channel',
    subtitle: '30-day attribution',
    isCollapsible: true,
    fields: [
      {
        name: 'channelDonut',
        type: 'donut-chart',
        value: {
          variant: 'donut',
          centerValue: '$18.42M',
          centerLabel: 'Total Sales',
          segments: [
            { name: 'Flagship & Regional POS', value: 11420000, formattedValue: '$11.42M' },
            { name: 'iOS & Android App', value: 4420000, formattedValue: '$4.42M' },
            { name: 'Desktop Web', value: 1840000, formattedValue: '$1.84M' },
            { name: 'Click & Collect', value: 740000, formattedValue: '$0.74M' },
          ],
        },
      },
    ],
  },
  play: async ({ canvas }) => {
    const pct = await canvas.findByText('62.0%');
    expect(pct).toBeVisible();
    const card = pct.closest('article') ?? pct.parentElement;
    if (card) {
      expect(card.scrollWidth).toBeLessThanOrEqual(card.clientWidth + 1);
    }
  },
});
