import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  fetchBatchedComponentData,
  fetchDemoUsers,
  fetchGlobalElements,
  fetchPageStructure,
  getStoredToken,
  loginWithEmail,
  logoutSession,
  setStoredToken,
} from './apiClient';

describe('apiClient (Live FastAPI contract)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    setStoredToken(null);
  });

  it('stores token on login and clears it on logout', async () => {
    const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/api/v1/auth/login')) {
        return new Response(
          JSON.stringify({
            token: 'tok-123',
            user: { id: 'u1', name: 'Maya', avatar: '', role: 'CEO', preferences: {} },
          }),
          { status: 200 },
        );
      }
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    });

    const loginRes = await loginWithEmail('maya.lin@aether.retail', 'demo');
    expect(loginRes.token).toBe('tok-123');
    expect(getStoredToken()).toBe('tok-123');

    await logoutSession();
    expect(getStoredToken()).toBeNull();
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('sends Bearer token, dateRange, countryCode, and storeId on batched POST', async () => {
    setStoredToken('tok-abc');
    const fetchSpy = vi.spyOn(window, 'fetch').mockImplementation(async () => {
      return new Response(JSON.stringify({ c1: { metric: 1 } }), { status: 200 });
    });

    await fetchDemoUsers();
    await fetchGlobalElements();
    await fetchPageStructure('executive-overview');
    const batchRes = await fetchBatchedComponentData({
      api: '/api/v1/retail/executive',
      dateRange: '6M',
      countryCode: 'US',
      storeId: 'us-nyc-soho',
      components: [{ componentId: 'c1', templateId: 'kpi-metric', fieldNames: ['metric'] }],
    });

    expect(batchRes).toEqual({ c1: { metric: 1 } });
    const lastCall = fetchSpy.mock.calls[fetchSpy.mock.calls.length - 1];
    expect(lastCall[0]).toBe('/api/v1/retail/executive');
    const init = lastCall[1] as RequestInit;
    expect((init.headers as Headers).get('Authorization')).toBe('Bearer tok-abc');
    expect(JSON.parse(String(init.body))).toMatchObject({
      dateRange: '6M',
      countryCode: 'US',
      storeId: 'us-nyc-soho',
    });
  });

  it('throws server detail message on HTTP error', async () => {
    vi.spyOn(window, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ detail: 'Invalid email or password' }), { status: 401 }),
    );
    await expect(loginWithEmail('bad@aether.retail', 'wrong')).rejects.toThrow(
      'Invalid email or password',
    );
  });
});
