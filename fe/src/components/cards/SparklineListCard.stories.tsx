import preview from '../../../.storybook/preview';
import { SparklineListCard } from './SparklineListCard';

const meta = preview.meta({
  component: SparklineListCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-lg">
        <Story />
      </div>
    ),
  ],
});

export const TopApiEndpoints = meta.story({
  args: {
    title: 'Top API Endpoints',
    subtitle: 'Requests per minute & 24h trend',
    badge: 'Edge',
    isCollapsible: true,
    fields: [
      {
        name: 'endpoints',
        type: 'ranked-list',
        value: {
          valueHeader: 'Req / min',
          items: [
            {
              id: '1',
              label: 'POST /v1/events/ingest',
              sublabel: '99.98% 2xx',
              value: '14,280',
              delta: '+18.4%',
              tone: 'positive',
              points: [
                { label: '1', value: 95 },
                { label: '2', value: 102 },
                { label: '3', value: 118 },
                { label: '4', value: 124 },
                { label: '5', value: 142 },
              ],
            },
            {
              id: '2',
              label: 'GET /v1/dashboards/query',
              sublabel: '99.92% 2xx',
              value: '8,410',
              delta: '+6.1%',
              tone: 'positive',
              points: [
                { label: '1', value: 78 },
                { label: '2', value: 79 },
                { label: '3', value: 81 },
                { label: '4', value: 83 },
                { label: '5', value: 84 },
              ],
            },
            {
              id: '3',
              label: 'POST /v1/auth/token',
              sublabel: '98.40% 2xx',
              value: '3,190',
              delta: '-4.2%',
              tone: 'negative',
              points: [
                { label: '1', value: 38 },
                { label: '2', value: 36 },
                { label: '3', value: 35 },
                { label: '4', value: 33 },
                { label: '5', value: 31 },
              ],
            },
            {
              id: '4',
              label: 'GET /v1/exports/csv',
              sublabel: '99.70% 2xx',
              value: '920',
              delta: '+1.2%',
              tone: 'neutral',
              points: [
                { label: '1', value: 90 },
                { label: '2', value: 92 },
                { label: '3', value: 91 },
                { label: '4', value: 93 },
                { label: '5', value: 92 },
              ],
            },
          ],
        },
      },
    ],
  },
});
