import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { AiAssistantDrawer } from './AiAssistantDrawer';

const UI_CONTEXT = {
  pageId: 'warehouse-inventory',
  pageTitle: 'Warehouse & Inventory Operations',
  visibleCards: ['Same-Day Dispatch SLA', 'Critical SKU Stockout Watchlist'],
  dateRange: '30D' as const,
  countryCode: null,
  storeId: null,
};

const meta = preview.meta({
  component: AiAssistantDrawer,
  parameters: { layout: 'fullscreen' },
});

export const EmptyWithSuggestions = meta.story({
  args: {
    isOpen: true,
    onClose: fn(),
    messages: [],
    uiContext: UI_CONTEXT,
    userRoleKey: 'executive',
    onSendMessage: fn(),
    onResolveHitl: fn(),
  },
});

export const GroundedWithHitlProposal = meta.story({
  args: {
    isOpen: true,
    onClose: fn(),
    uiContext: UI_CONTEXT,
    userRoleKey: 'executive',
    onSendMessage: fn(),
    onResolveHitl: fn(),
    onNewChat: fn(),
    messages: [
      {
        id: '1',
        role: 'user',
        content: 'Draft a transfer of 800 units of AET-402 from Newark Hub to Rotterdam EU Hub.',
      },
      {
        id: '2',
        role: 'assistant',
        content: [
          '### Stockout Summary',
          '',
          '| SKU | Hub | On Hand | Cover |',
          '| --- | --- | --- | --- |',
          '| `AET-402` | Rotterdam EU | 142 | **2.4 days** |',
          '| `AET-402` | Newark Hub | 920 | 14.5 days |',
          '',
          '- I drafted transfer proposal `trf-901` to move **800 units** to Rotterdam.',
          '- Click **Approve & Execute** below to update SQLite inventory.',
        ].join('\n'),
        toolsCalled: ['get_sku_stockout_risks', 'draft_inter_hub_transfer'],
        groundingStatus: 'grounded',
        hitlProposal: {
          proposalId: 'trf-901',
          type: 'inventory_transfer',
          status: 'pending',
          sku: 'AET-402',
          fromWarehouse: 'Newark Hub',
          toWarehouse: 'Rotterdam EU Hub',
          quantity: 800,
          rationale: 'Prevent Rotterdam stockout',
        },
      },
    ],
  },
  play: async ({ args, canvas, userEvent }) => {
    const approveBtn = canvas.getByRole('button', { name: /approve & execute/i });
    await userEvent.click(approveBtn);
    await expect(args.onResolveHitl).toHaveBeenCalledWith('trf-901', 'approved');
  },
});

export const StreamingStatus = meta.story({
  args: {
    isOpen: true,
    onClose: fn(),
    uiContext: UI_CONTEXT,
    isSending: true,
    statusText: 'Executed tools: get_revenue_and_kpi_summary',
    onSendMessage: fn(),
    messages: [
      { id: '1', role: 'user', content: 'Summarize global revenue in the last 30 days' },
    ],
  },
});
