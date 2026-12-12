import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { BaseCard } from './BaseCard';

const meta = preview.meta({
  component: BaseCard,
  parameters: {
    layout: 'padded',
  },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-md">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  args: {
    title: 'Active Sessions',
    subtitle: 'Real-time connected users',
    badge: 'Live',
    isCollapsible: true,
    fields: [{ name: 'placeholder', type: 'text', value: 'ok' }],
    children: (
      <div className="text-sm text-[var(--sd-text-secondary)]">
        Card body slot — any analytics template renders inside this shell.
      </div>
    ),
  },
});

export const CollapsibleInteraction = meta.story({
  args: {
    ...Default.input.args,
    title: 'Collapsible Card',
    isCollapsible: true,
  },
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: /collapse collapsible card/i });
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  },
});

export const Loading = meta.story({
  args: {
    title: 'Monthly Recurring Revenue',
    subtitle: 'Syncing Stripe ledger...',
    isCollapsible: false,
    isLoading: true,
  },
});

export const Empty = meta.story({
  args: {
    title: 'Conversion Events',
    subtitle: 'Last 24 hours',
    isCollapsible: false,
    fields: [],
    emptyMessage: 'No conversion events recorded yet.',
  },
});

export const ErrorState = meta.story({
  name: 'Error',
  args: {
    title: 'API Error Rate',
    subtitle: 'us-east-1 cluster',
    isCollapsible: false,
    error: 'Upstream telemetry timeout after 5000ms.',
  },
});

export const CustomStyled = meta.story({
  args: {
    title: 'Custom Styled Card',
    subtitle: 'Demonstrates inline CSS overrides via styles prop',
    isCollapsible: true,
    styles: {
      'border-color': 'var(--sd-accent)',
      'border-width': '1.5px',
    },
    fields: [{ name: 'note', type: 'text', value: 'Styled' }],
    children: (
      <p className="text-sm text-[var(--sd-text-secondary)]">
        Border overridden using <code>styles</code> key-value map.
      </p>
    ),
  },
});
