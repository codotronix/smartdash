import preview from '../../../.storybook/preview';
import { ActivityFeedCard } from './ActivityFeedCard';

const meta = preview.meta({
  component: ActivityFeedCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-lg">
        <Story />
      </div>
    ),
  ],
});

export const DeploymentAndAuditLog = meta.story({
  args: {
    title: 'Workspace Activity',
    subtitle: 'Recent deployments & billing alerts',
    isCollapsible: true,
    fields: [
      {
        name: 'events',
        type: 'activity-feed',
        value: {
          events: [
            {
              id: '1',
              actor: 'CI/CD Pipeline',
              action: 'promoted release',
              target: 'v2.14.0 to production',
              timestamp: '4m ago',
              tone: 'positive',
            },
            {
              id: '2',
              actor: 'Anomaly Detector',
              action: 'flagged latency spike in',
              target: 'eu-central-1',
              timestamp: '22m ago',
              tone: 'warning',
            },
            {
              id: '3',
              actor: 'Maya Lin',
              action: 'updated retention policy for',
              target: 'Raw Events',
              timestamp: '1h ago',
              tone: 'info',
            },
            {
              id: '4',
              actor: 'Stripe Webhook',
              action: 'reported failed invoice for',
              target: 'Cobalt Systems',
              timestamp: '3h ago',
              tone: 'negative',
            },
          ],
        },
      },
    ],
  },
});
