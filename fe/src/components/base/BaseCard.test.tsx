import { describe, expect, it } from 'vitest';
import { clickElement, renderElement } from '../../test/renderHelper';
import { BaseCard } from './BaseCard';
import { TrendBadge } from './TrendBadge';

describe('BaseCard & TrendBadge', () => {
  it('renders loading, empty, error, and collapsible states', async () => {
    const { container, rerender, unmount } = await renderElement(
      <BaseCard title="Test Card" subtitle="Sub" badge="Live" isCollapsible={true} isLoading={true} />,
    );
    expect(container.querySelector('[role="status"]')).not.toBeNull();

    await rerender(
      <BaseCard title="Test Card" isCollapsible={false} error="Timeout" />,
    );
    expect(container.textContent).toContain('Timeout');

    await rerender(
      <BaseCard title="Test Card" isCollapsible={false} fields={[]} emptyMessage="Nothing here" />,
    );
    expect(container.textContent).toContain('Nothing here');

    await rerender(
      <BaseCard title="Test Card" isCollapsible={true} fields={[{ name: 'a', type: 'text', value: 'ok' }]}>
        <div>Body Content</div>
      </BaseCard>,
    );
    expect(container.textContent).toContain('Body Content');
    const toggleBtn = container.querySelector('button[aria-expanded]');
    await clickElement(toggleBtn);
    expect(container.textContent).not.toContain('Body Content');

    await unmount();
  });

  it('renders TrendBadge for up, down, and flat directions', async () => {
    const { container, unmount } = await renderElement(
      <div>
        <TrendBadge trend={{ delta: 5.2, direction: 'up', comparisonLabel: 'vs prev' }} />
        <TrendBadge trend={{ delta: -3.1, direction: 'down' }} />
        <TrendBadge trend={{ delta: 0, direction: 'flat' }} />
      </div>,
    );
    expect(container.textContent).toContain('+5.2%');
    expect(container.textContent).toContain('vs prev');
    expect(container.textContent).toContain('-3.1%');
    expect(container.textContent).toContain('0%');
    await unmount();
  });
});
