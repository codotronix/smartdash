import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { InsightCalloutCard } from './InsightCalloutCard';

const meta = preview.meta({
  component: InsightCalloutCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-lg">
        <Story />
      </div>
    ),
  ],
});

export const ConversionAnomalyWarning = meta.story({
  args: {
    title: 'Automated Insight',
    subtitle: 'Detected 15 minutes ago',
    badge: 'Smart Alert',
    isCollapsible: true,
    onAction: fn(),
    fields: [
      {
        name: 'insight',
        type: 'insight',
        value: {
          severity: 'warning',
          headline: 'Mobile Safari checkout drop-off increased',
          description:
            'Step 3 payment validation errors rose by 34% on iOS 18 Safari after the 14:20 UTC deployment.',
          metricImpact: '-4.2% conv.',
          actionLabel: 'Inspect Error Logs',
        },
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    const btn = canvas.getByRole('button', { name: /inspect error logs/i });
    await userEvent.click(btn);
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
});

export const GrowthOpportunity = meta.story({
  args: {
    title: 'Revenue Signal',
    isCollapsible: false,
    onAction: fn(),
    fields: [
      {
        name: 'insight',
        type: 'insight',
        value: {
          severity: 'positive',
          headline: '14 Pro workspaces exceeded seat quota',
          description:
            'Accounts hitting 95%+ seat utilization this week have a 3.1x higher Enterprise upgrade rate.',
          metricImpact: '+$28K ARR potential',
          actionLabel: 'View Upgrade Candidates',
        },
      },
    ],
  },
});
