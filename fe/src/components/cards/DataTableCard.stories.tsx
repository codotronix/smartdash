import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { DataTableCard } from './DataTableCard';

const meta = preview.meta({
  component: DataTableCard,
  parameters: { layout: 'padded' },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-3xl">
        <Story />
      </div>
    ),
  ],
});

export const RecentEnterpriseInvoices = meta.story({
  args: {
    title: 'Top Customer Accounts',
    subtitle: 'Click column headers to sort by MRR or seats',
    badge: 'Billing',
    isCollapsible: true,
    fields: [
      {
        name: 'accountsTable',
        type: 'table',
        value: {
          columns: [
            { key: 'account', label: 'Account', sortable: true },
            { key: 'plan', label: 'Plan' },
            { key: 'seats', label: 'Seats', align: 'right', sortable: true },
            { key: 'mrr', label: 'MRR ($)', align: 'right', sortable: true },
            { key: 'status', label: 'Health', align: 'right' },
          ],
          rows: [
            {
              id: '1',
              account: 'Acme Global',
              plan: 'Enterprise',
              seats: 240,
              mrr: 14400,
              status: { label: 'Healthy', tone: 'positive' },
            },
            {
              id: '2',
              account: 'Northstar Labs',
              plan: 'Enterprise',
              seats: 120,
              mrr: 7200,
              status: { label: 'At Risk', tone: 'warning' },
            },
            {
              id: '3',
              account: 'Vanguard AI',
              plan: 'Pro',
              seats: 48,
              mrr: 1920,
              status: { label: 'Healthy', tone: 'positive' },
            },
            {
              id: '4',
              account: 'Cobalt Systems',
              plan: 'Pro',
              seats: 32,
              mrr: 1280,
              status: { label: 'Past Due', tone: 'negative' },
            },
          ],
        },
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const seatsHeader = canvas.getByRole('button', { name: /seats/i });
    await userEvent.click(seatsHeader);
    await expect(canvas.getByText('Acme Global')).toBeInTheDocument();
  },
});
