import { describe, expect, it, vi } from 'vitest';
import { clickElement, renderElement } from '../../test/renderHelper';
import { AiAssistantDrawer } from './AiAssistantDrawer';

describe('AiAssistantDrawer', () => {
  it('renders context banner, suggested prompts, HITL proposal, and handles clicks', async () => {
    const onSend = vi.fn();
    const onResolveHitl = vi.fn();
    const onClose = vi.fn();
    const onNewChat = vi.fn();

    const uiContext = {
      pageId: 'warehouse-inventory',
      pageTitle: 'Warehouse & Inventory Operations',
      visibleCards: ['Critical SKU Stockout Watchlist'],
      dateRange: '30D' as const,
      countryCode: null,
      storeId: null,
    };

    const { container, rerender, unmount } = await renderElement(
      <AiAssistantDrawer
        isOpen={true}
        onClose={onClose}
        messages={[]}
        uiContext={uiContext}
        userRoleKey="executive"
        onSendMessage={onSend}
        onResolveHitl={onResolveHitl}
      />,
    );

    expect(container.textContent).toContain('Warehouse & Inventory Operations');
    const suggestionBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('critical risk of stockout'),
    );
    await clickElement(suggestionBtn ?? null);
    expect(onSend).toHaveBeenCalledTimes(1);

    await rerender(
      <AiAssistantDrawer
        isOpen={true}
        onClose={onClose}
        uiContext={uiContext}
        userRoleKey="executive"
        onSendMessage={onSend}
        onResolveHitl={onResolveHitl}
        onNewChat={onNewChat}
        isSending={true}
        statusText="Executing tools..."
        messages={[
          { id: '1', role: 'user', content: 'Draft transfer' },
          {
            id: '2',
            role: 'assistant',
            content: 'Ready to transfer 800 units.',
            toolsCalled: ['draft_inter_hub_transfer'],
            groundingStatus: 'grounded',
            hitlProposal: {
              proposalId: 'trf-1',
              type: 'inventory_transfer',
              status: 'pending',
              sku: 'AET-402',
              fromWarehouse: 'Newark Hub',
              toWarehouse: 'Rotterdam EU Hub',
              quantity: 800,
              rationale: 'Stockout prevention',
            },
          },
        ]}
      />,
    );

    expect(container.textContent).toContain('Grounded in SQLite');
    expect(container.textContent).toContain('Executing tools...');

    const approveBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Approve & Execute'),
    );
    await clickElement(approveBtn ?? null);
    expect(onResolveHitl).toHaveBeenCalledWith('trf-1', 'approved');

    await clickElement(container.querySelector('button[aria-label="Close AI assistant"]'));
    expect(onClose).toHaveBeenCalledTimes(1);

    await unmount();
  });
});
