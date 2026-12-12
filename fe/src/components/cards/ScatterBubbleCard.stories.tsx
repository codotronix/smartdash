import preview from '../../../.storybook/preview';
import { ScatterBubbleCard } from './ScatterBubbleCard';

const meta = preview.meta({
  component: ScatterBubbleCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-2xl">
        <Story />
      </div>
    ),
  ],
});

export const AccountUsageVsNps = meta.story({
  args: {
    title: 'Feature Adoption vs. NPS Score',
    subtitle: 'Bubble size represents seat count',
    badge: 'Correlation',
    isCollapsible: true,
    fields: [
      {
        name: 'correlation',
        type: 'scatter-chart',
        value: {
          xLabel: 'Weekly Active Features',
          yLabel: 'NPS Score',
          showBubbles: true,
          points: [
            { label: 'Acme Corp', x: 8, y: 74, z: 240, group: 'Enterprise' },
            { label: 'Globex', x: 6, y: 62, z: 180, group: 'Enterprise' },
            { label: 'Initech', x: 3, y: 38, z: 90, group: 'Pro' },
            { label: 'Umbrella', x: 9, y: 82, z: 320, group: 'Enterprise' },
            { label: 'Soylent', x: 5, y: 55, z: 110, group: 'Pro' },
            { label: 'Stark Ind', x: 7, y: 69, z: 210, group: 'Enterprise' },
            { label: 'Hooli', x: 2, y: 29, z: 70, group: 'Starter' },
            { label: 'Pied Piper', x: 7, y: 78, z: 140, group: 'Pro' },
          ],
        },
      },
    ],
  },
});
