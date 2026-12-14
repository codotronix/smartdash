import { afterEach, describe, expect, it, vi } from 'vitest';
import { setStoredToken } from './apiClient';
import {
  fetchAgentHistory,
  resolveHitlProposal,
  sendAgentChatStream,
} from './agentClient';

function makeSseResponse(events: string[]): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      for (const chunk of events) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });
  return new Response(stream, {
    status: 200,
    headers: { 'Content-Type': 'text/event-stream' },
  });
}

describe('agentClient', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    setStoredToken(null);
  });

  it('parses SSE status and answer events in sendAgentChatStream', async () => {
    setStoredToken('tok-1');
    const statuses: string[] = [];

    vi.spyOn(window, 'fetch').mockResolvedValue(
      makeSseResponse([
        'data: {"type":"status","message":"Routing..."}\n\n',
        'data: {"type":"answer","threadId":"thr-1","answer":"Sales are $18.42M","toolsCalled":["get_revenue_and_kpi_summary"],"groundingStatus":"grounded","hitlProposal":null}\n\n',
        'data: {"type":"done"}\n\n',
      ]),
    );

    const res = await sendAgentChatStream(
      {
        threadId: null,
        message: 'Summarize sales',
        uiContext: {
          pageId: 'executive-overview',
          visibleCards: [],
          dateRange: '30D',
          countryCode: null,
          storeId: null,
        },
      },
      (s) => statuses.push(s),
    );

    expect(statuses).toEqual(['Routing...']);
    expect(res.threadId).toBe('thr-1');
    expect(res.answer).toContain('$18.42M');
  });

  it('throws on SSE error event and HTTP failures', async () => {
    vi.spyOn(window, 'fetch').mockResolvedValueOnce(
      makeSseResponse(['data: {"type":"error","message":"Rate limited"}\n\n']),
    );
    await expect(
      sendAgentChatStream({
        threadId: null,
        message: 'Hi',
        uiContext: { pageId: 'executive-overview', visibleCards: [], dateRange: '30D', countryCode: null, storeId: null },
      }),
    ).rejects.toThrow('Rate limited');

    vi.spyOn(window, 'fetch').mockResolvedValueOnce(new Response('fail', { status: 500 }));
    await expect(
      sendAgentChatStream({
        threadId: null,
        message: 'Hi',
        uiContext: { pageId: 'executive-overview', visibleCards: [], dateRange: '30D', countryCode: null, storeId: null },
      }),
    ).rejects.toThrow('500');
  });

  it('fetches agent history and resolves HITL proposals', async () => {
    vi.spyOn(window, 'fetch')
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            threadId: 'thr-1',
            messages: [{ id: '1', role: 'user', content: 'Hello' }],
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({ proposalId: 'trf-1', status: 'approved' }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ detail: 'Forbidden' }), { status: 403 }),
      );

    const hist = await fetchAgentHistory('thr-1');
    expect(hist).toHaveLength(1);

    const resolved = await resolveHitlProposal('trf-1', 'approved');
    expect(resolved.status).toBe('approved');

    await expect(resolveHitlProposal('trf-2', 'rejected')).rejects.toThrow('Forbidden');
  });
});
