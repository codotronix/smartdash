import type { IDemoUser, IGlobalElements, IUser } from '../types/global';
import type { BatchedComponentResponse, IBatchedComponentRequest, IPage } from '../types/page';

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';
export const IS_STATIC_DEMO = import.meta.env.VITE_STATIC_DEMO === 'true';
const TOKEN_KEY = 'smartdash_auth_token';
const STATIC_USER_KEY = 'smartdash_static_demo_user';

const STATIC_DEMO_USERS: IDemoUser[] = [
  {
    id: 'usr-ceo',
    email: 'maya.lin@aether.retail',
    name: 'Maya Lin',
    title: 'Global CEO',
    role: 'executive',
    assignedCountry: null,
    assignedStoreId: null,
  },
  {
    id: 'usr-us-mgr',
    email: 'elena.rostova@aether.retail',
    name: 'Elena Rostova',
    title: 'US Country Director',
    role: 'country_manager',
    assignedCountry: 'US',
    assignedStoreId: null,
  },
  {
    id: 'usr-nyc-mgr',
    email: 'claire.vance@aether.retail',
    name: 'Claire Vance',
    title: 'Store Manager · NYC SoHo',
    role: 'store_manager',
    assignedCountry: 'US',
    assignedStoreId: 'us-nyc-soho',
  },
];

export function getStoredToken(): string | null {
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_KEY);
      window.localStorage.removeItem(STATIC_USER_KEY);
    }
  } catch {
    // ignore storage errors in restricted contexts
  }
}

async function httpJson<T>(url: string, init?: RequestInit): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(init?.headers);
  headers.set('Accept', 'application/json');
  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !IS_STATIC_DEMO) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE}${url}`, {
    ...init,
    headers,
  });

  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try {
      const errBody = (await response.json()) as { detail?: string };
      if (errBody.detail) detail = errBody.detail;
    } catch {
      // ignore non-json errors
    }
    throw new Error(detail);
  }

  return (await response.json()) as T;
}

export async function fetchDemoUsers(signal?: AbortSignal): Promise<IDemoUser[]> {
  if (IS_STATIC_DEMO) {
    return STATIC_DEMO_USERS;
  }
  return httpJson<IDemoUser[]>('/api/v1/auth/demo-users', { signal });
}

export async function loginWithEmail(
  email: string,
  password = 'demo',
): Promise<{ token: string; user: IUser }> {
  if (IS_STATIC_DEMO) {
    const matched =
      STATIC_DEMO_USERS.find((u) => u.email === email) ?? STATIC_DEMO_USERS[0];
    const token = `static-demo-${matched.id}`;
    setStoredToken(token);
    try {
      window.localStorage.setItem(STATIC_USER_KEY, JSON.stringify(matched));
    } catch {
      // ignore
    }
    return {
      token,
      user: {
        id: matched.id,
        email: matched.email,
        name: matched.name,
        avatar: '',
        role: matched.title,
        roleKey: matched.role,
        assignedCountry: matched.assignedCountry,
        assignedStoreId: matched.assignedStoreId,
        preferences: { theme: 'light' },
      },
    };
  }

  const res = await httpJson<{ token: string; user: IUser }>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setStoredToken(res.token);
  return res;
}

export async function logoutSession(): Promise<void> {
  if (!IS_STATIC_DEMO && getStoredToken()) {
    try {
      await httpJson('/api/v1/auth/logout', { method: 'POST' });
    } catch {
      // clear local token even if server is unreachable
    }
  }
  setStoredToken(null);
}

export async function fetchGlobalElements(signal?: AbortSignal): Promise<IGlobalElements> {
  if (IS_STATIC_DEMO) {
    const staticGlobal = await httpJson<IGlobalElements>('./mock-api/global-elements.json', {
      signal,
    });
    return {
      ...staticGlobal,
      scopeOptions: {
        canSelectCountry: true,
        canSelectStore: true,
        countries: [
          { code: 'US', name: 'United States', region: 'North America' },
          { code: 'UK', name: 'United Kingdom', region: 'Europe' },
          { code: 'DE', name: 'Germany', region: 'Europe' },
          { code: 'JP', name: 'Japan', region: 'APAC' },
        ],
        stores: [
          { id: 'us-nyc-soho', name: 'NYC SoHo Flagship', countryCode: 'US', city: 'New York', format: 'Flagship' },
          { id: 'jp-tok-shibuya', name: 'Tokyo Shibuya Flagship', countryCode: 'JP', city: 'Tokyo', format: 'Flagship' },
        ],
      },
    };
  }

  return httpJson<IGlobalElements>('/api/v1/global-elements', { signal });
}

export async function fetchPageStructure(pageId: string, signal?: AbortSignal): Promise<IPage> {
  if (IS_STATIC_DEMO) {
    return httpJson<IPage>(`./mock-api/pages/${encodeURIComponent(pageId)}.json`, { signal });
  }
  return httpJson<IPage>(`/api/v1/pages/${encodeURIComponent(pageId)}`, { signal });
}

export async function fetchBatchedComponentData(
  request: IBatchedComponentRequest,
  signal?: AbortSignal,
): Promise<BatchedComponentResponse> {
  if (IS_STATIC_DEMO) {
    const allResponses = await httpJson<Record<string, BatchedComponentResponse>>(
      `./mock-api/api-responses.json?endpoint=${encodeURIComponent(request.api)}`,
      { signal },
    );
    const endpointData = allResponses[request.api] ?? {};
    const result: BatchedComponentResponse = {};
    for (const item of request.components) {
      const componentData = endpointData[item.componentId];
      if (!componentData) continue;
      const filteredFields: Record<string, unknown> = {};
      for (const fieldName of item.fieldNames) {
        if (Object.prototype.hasOwnProperty.call(componentData, fieldName)) {
          filteredFields[fieldName] = componentData[fieldName];
        }
      }
      result[item.componentId] = filteredFields;
    }
    return result;
  }

  return httpJson<BatchedComponentResponse>(request.api, {
    method: 'POST',
    signal,
    body: JSON.stringify({
      dateRange: request.dateRange ?? '30D',
      countryCode: request.countryCode ?? null,
      storeId: request.storeId ?? null,
      components: request.components,
    }),
  });
}
