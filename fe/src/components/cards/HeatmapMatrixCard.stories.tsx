import preview from '../../../.storybook/preview';
import { HeatmapMatrixCard } from './HeatmapMatrixCard';

const meta = preview.meta({
  component: HeatmapMatrixCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-2xl">
        <Story />
      </div>
    ),
  ],
});

export const WeeklyCohortRetention = meta.story({
  args: {
    title: 'Weekly Cohort Retention',
    subtitle: 'Percentage of active users returning by week',
    badge: 'Cohort',
    isCollapsible: true,
    fields: [
      {
        name: 'retention',
        type: 'heatmap',
        value: {
          colorScale: 'emerald',
          unit: '%',
          xLabels: ['W0', 'W1', 'W2', 'W3', 'W4', 'W5'],
          yLabels: ['Oct 07', 'Oct 14', 'Oct 21', 'Oct 28', 'Nov 04'],
          cells: [
            { y: 'Oct 07', x: 'W0', value: 100 },
            { y: 'Oct 07', x: 'W1', value: 64 },
            { y: 'Oct 07', x: 'W2', value: 52 },
            { y: 'Oct 07', x: 'W3', value: 46 },
            { y: 'Oct 07', x: 'W4', value: 41 },
            { y: 'Oct 07', x: 'W5', value: 39 },

            { y: 'Oct 14', x: 'W0', value: 100 },
            { y: 'Oct 14', x: 'W1', value: 68 },
            { y: 'Oct 14', x: 'W2', value: 55 },
            { y: 'Oct 14', x: 'W3', value: 49 },
            { y: 'Oct 14', x: 'W4', value: 44 },

            { y: 'Oct 21', x: 'W0', value: 100 },
            { y: 'Oct 21', x: 'W1', value: 71 },
            { y: 'Oct 21', x: 'W2', value: 59 },
            { y: 'Oct 21', x: 'W3', value: 53 },

            { y: 'Oct 28', x: 'W0', value: 100 },
            { y: 'Oct 28', x: 'W1', value: 74 },
            { y: 'Oct 28', x: 'W2', value: 62 },

            { y: 'Nov 04', x: 'W0', value: 100 },
            { y: 'Nov 04', x: 'W1', value: 77 },
          ],
        },
      },
    ],
  },
});
