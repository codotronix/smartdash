import preview from '../../../.storybook/preview';
import { FunnelCard } from './FunnelCard';

const meta = preview.meta({
  component: FunnelCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-xl">
        <Story />
      </div>
    ),
  ],
});

export const OnboardingConversionFunnel = meta.story({
  args: {
    title: 'Self-Serve Activation Funnel',
    subtitle: 'Signup to paid conversion (last 30 days)',
    badge: '11.4% overall',
    isCollapsible: true,
    fields: [
      {
        name: 'activation',
        type: 'funnel',
        value: {
          steps: [
            { id: '1', label: 'Visited Pricing Page', count: 42000 },
            { id: '2', label: 'Created Workspace', count: 16800 },
            { id: '3', label: 'Connected Data Source', count: 9240 },
            { id: '4', label: 'Invited Team Member', count: 5910 },
            { id: '5', label: 'Upgraded to Paid Plan', count: 4788 },
          ],
        },
      },
    ],
  },
});
