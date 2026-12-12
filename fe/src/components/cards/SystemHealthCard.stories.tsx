import preview from '../../../.storybook/preview';
import { SystemHealthCard } from './SystemHealthCard';

const meta = preview.meta({
  component: SystemHealthCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-lg">
        <Story />
      </div>
    ),
  ],
});

export const ClusterServicesStatus = meta.story({
  args: {
    title: 'Core Infrastructure Health',
    subtitle: 'Live uptime & p95 latency',
    badge: '4/5 Healthy',
    isCollapsible: true,
    fields: [
      {
        name: 'services',
        type: 'health-status',
        value: {
          services: [
            {
              id: '1',
              name: 'Ingestion API Gateway',
              region: 'us-east-1',
              status: 'operational',
              uptimePercent: 99.99,
              latencyMs: 38,
            },
            {
              id: '2',
              name: 'ClickHouse Query Engine',
              region: 'us-east-1',
              status: 'operational',
              uptimePercent: 99.95,
              latencyMs: 112,
            },
            {
              id: '3',
              name: 'Webhook Dispatcher',
              region: 'eu-central-1',
              status: 'degraded',
              uptimePercent: 98.4,
              latencyMs: 420,
            },
            {
              id: '4',
              name: 'Auth & SSO Service',
              region: 'global',
              status: 'operational',
              uptimePercent: 100.0,
              latencyMs: 24,
            },
          ],
        },
      },
    ],
  },
});
