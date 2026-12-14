import { afterEach, describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import executiveOverviewJson from '../../synthetic-data/pages/executive-overview.json';
import globalElementsJson from '../../synthetic-data/global-elements.json';
import apiResponsesJson from '../../synthetic-data/api-responses.json';
import { setStoredToken } from './services/apiClient';
import { clickElement, renderElement } from './test/renderHelper';
import { App } from './App';

async function waitForText(container: HTMLElement, text: string, timeoutMs = 2000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (container.textContent?.includes(text)) return;
    await act(async () => {
      await new Promise((r) => setTimeout(r, 30));
    });
  }
  throw new Error(`Timed out waiting for text: "${text}"`);
}

describe('App (Sign-In, 3-step config boot, RBAC filter & Sign-Out)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    setStoredToken(null);
    window.location.hash = '';
  });

  it('shows SignInPage, signs in, loads dashboard from API, toggles theme, and signs out', async () => {
    setStoredToken(null);
    window.location.hash = '';

    vi.spyOn(window, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/api/v1/auth/demo-users')) {
        return new Response(
          JSON.stringify([
            { id: 'usr-ceo', email: 'maya.lin@aether.retail', name: 'Maya Lin', title: 'Global CEO', role: 'executive' },
          ]),
          { status: 200 },
        );
      }
      if (url.endsWith('/api/v1/auth/login')) {
        return new Response(
          JSON.stringify({
            token: 'test-token',
            user: { id: 'usr-ceo', name: 'Maya Lin', avatar: '', role: 'Global CEO', roleKey: 'executive', preferences: { theme: 'light' } },
          }),
          { status: 200 },
        );
      }
      if (url.endsWith('/api/v1/global-elements')) {
        return new Response(
          JSON.stringify({
            ...globalElementsJson,
            scopeOptions: {
              canSelectCountry: true,
              canSelectStore: true,
              countries: [{ code: 'US', name: 'United States', region: 'North America' }],
              stores: [{ id: 'us-nyc-soho', name: 'NYC SoHo Flagship', countryCode: 'US', city: 'New York', format: 'Flagship' }],
            },
          }),
          { status: 200 },
        );
      }
      if (url.includes('/api/v1/pages/')) {
        return new Response(JSON.stringify(executiveOverviewJson), { status: 200 });
      }
      if (url.endsWith('/api/v1/retail/executive')) {
        return new Response(
          JSON.stringify((apiResponsesJson as Record<string, unknown>)['/api/v1/retail/executive']),
          { status: 200 },
        );
      }
      if (url.endsWith('/api/v1/agent/chat/stream')) {
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
          start(controller) {
            controller.enqueue(
              encoder.encode(
                'data: {"type":"answer","threadId":"thr-app-1","answer":"Global sales are $18.42M.","toolsCalled":["get_revenue_and_kpi_summary"],"groundingStatus":"grounded","hitlProposal":{"proposalId":"trf-app-1","type":"inventory_transfer","status":"pending","sku":"AET-402","fromWarehouse":"Newark Hub","toWarehouse":"Rotterdam EU Hub","quantity":500,"rationale":"Restock"}}\n\n',
              ),
            );
            controller.enqueue(encoder.encode('data: {"type":"done"}\n\n'));
            controller.close();
          },
        });
        return new Response(stream, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
      }
      if (url.includes('/api/v1/agent/hitl/')) {
        return new Response(JSON.stringify({ proposalId: 'trf-app-1', status: 'approved' }), { status: 200 });
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });

    const { container, unmount } = await renderElement(<App />);

    await waitForText(container, 'Maya Lin');
    const ceoBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Maya Lin'),
    );
    await clickElement(ceoBtn ?? null);

    await waitForText(container, 'NYC SoHo Flagship');
    expect(window.location.hash).toBe('#/executive-overview');

    // Open Ana AI Assistant, send a prompt, and approve HITL proposal
    const aiBtn = container.querySelector('button[aria-label="Ask Ana"]');
    await clickElement(aiBtn);
    await waitForText(container, 'Ana · AI Analyst');

    const suggestionBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Summarize revenue'),
    );
    await clickElement(suggestionBtn ?? null);
    await waitForText(container, 'Global sales are $18.42M.');

    const approveBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Approve & Execute'),
    );
    await clickElement(approveBtn ?? null);
    await waitForText(container, 'approved');

    const newChatBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('New chat'),
    );
    await clickElement(newChatBtn ?? null);

    const themeBtn = container.querySelector('button[aria-label*="Switch to dark mode"]');
    await clickElement(themeBtn);
    expect(container.querySelector('[data-theme="dark"]')).not.toBeNull();

    const signOutBtn = container.querySelector('button[aria-label="Sign out"]');
    await clickElement(signOutBtn);
    await waitForText(container, 'Quick-Launch Test Personas');

    await unmount();
  });

  it('hides Ana AI assistant when ai-chat.enabled is false in global-elements', async () => {
    setStoredToken('tok-disabled');
    vi.spyOn(window, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/api/v1/global-elements')) {
        return new Response(
          JSON.stringify({
            ...globalElementsJson,
            'ai-chat': { enabled: false, name: 'Ana' },
          }),
          { status: 200 },
        );
      }
      if (url.includes('/api/v1/pages/')) {
        return new Response(JSON.stringify(executiveOverviewJson), { status: 200 });
      }
      if (url.endsWith('/api/v1/retail/executive')) {
        return new Response(
          JSON.stringify((apiResponsesJson as Record<string, unknown>)['/api/v1/retail/executive']),
          { status: 200 },
        );
      }
      return new Response(JSON.stringify([]), { status: 200 });
    });

    const { container, unmount } = await renderElement(<App />);
    await waitForText(container, 'NYC SoHo Flagship');
    expect(container.querySelector('button[aria-label="Ask Ana"]')).toBeNull();
    await unmount();
  });
});
