import { describe, expect, it } from 'vitest';
import { act } from 'react';
import { clickElement, renderElement } from './test/renderHelper';
import { App } from './App';

async function waitForText(container: HTMLElement, text: string, timeoutMs = 2000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (container.textContent?.includes(text)) return;
    await act(async () => {
      await new Promise((r) => setTimeout(r, 40));
    });
  }
  throw new Error(`Timed out waiting for text: "${text}"`);
}

describe('App (3-step config boot & multipage navigation)', () => {
  it('boots GlobalElements, loads initial page, toggles theme, and navigates with hash sync', async () => {
    window.location.hash = '';
    const { container, unmount } = await renderElement(<App />);

    await waitForText(container, 'SmartDash · Aether Retail');
    await waitForText(container, 'NYC SoHo Flagship');
    expect(window.location.hash).toBe('#/executive-overview');

    // Toggle dark theme
    const themeBtn = container.querySelector('button[aria-label*="Switch to dark mode"]');
    await clickElement(themeBtn);
    expect(container.querySelector('[data-theme="dark"]')).not.toBeNull();

    // Navigate to Store Intelligence
    const storeBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Store Intelligence'),
    );
    await clickElement(storeBtn ?? null);
    await waitForText(container, '284,600');
    expect(window.location.hash).toBe('#/store-intelligence');

    await unmount();
  });
});
