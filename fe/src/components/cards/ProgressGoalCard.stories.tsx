import preview from '../../../.storybook/preview';
import { ProgressGoalCard } from './ProgressGoalCard';

const meta = preview.meta({
  component: ProgressGoalCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md">
        <Story />
      </div>
    ),
  ],
});

export const QuarterlySalesQuota = meta.story({
  args: {
    title: 'Q4 Enterprise Pipeline Goal',
    subtitle: 'Closed-won ARR against quarterly target',
    badge: '78% of quarter elapsed',
    isCollapsible: true,
    fields: [
      {
        name: 'quota',
        type: 'progress',
        value: {
          current: 845000,
          target: 1000000,
          formattedCurrent: '$845K',
          formattedTarget: '$1.00M',
          statusLabel: 'On track (+6.5% ahead of pace)',
          tone: 'positive',
        },
      },
      {
        name: 'daysLeft',
        type: 'text',
        value: '19 days remaining',
      },
    ],
  },
});

export const StorageUsageWarning = meta.story({
  args: {
    title: 'Data Warehouse Storage',
    subtitle: 'Allocated cluster capacity',
    isCollapsible: false,
    fields: [
      {
        name: 'storage',
        type: 'progress',
        value: {
          current: 8.7,
          target: 10,
          unit: 'TB',
          statusLabel: 'Approaching capacity',
          tone: 'warning',
        },
      },
      {
        name: 'forecast',
        type: 'text',
        value: 'Auto-scale triggers at 90%',
      },
    ],
  },
});
