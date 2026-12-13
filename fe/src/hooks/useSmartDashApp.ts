import { useCallback, useEffect, useRef, useState } from 'react';
import {
  fetchDemoUsers,
  fetchGlobalElements,
  fetchPageStructure,
  getStoredToken,
  loginWithEmail,
  logoutSession,
  setStoredToken,
} from '../services/apiClient';
import type { DateRangeKey, IDemoUser, IGlobalElements, INavItem } from '../types/global';
import type { IPage } from '../types/page';

function findNavItemById(items: INavItem[], targetId: string): INavItem | undefined {
  for (const item of items) {
    if (item.id === targetId) return item;
    if (Array.isArray(item.value)) {
      const nested = findNavItemById(item.value, targetId);
      if (nested) return nested;
    }
  }
  return undefined;
}

function findNavItemByPageId(items: INavItem[], pageId: string): INavItem | undefined {
  for (const item of items) {
    if (item.data?.pageId === pageId) return item;
    if (Array.isArray(item.value)) {
      const nested = findNavItemByPageId(item.value, pageId);
      if (nested) return nested;
    }
  }
  return undefined;
}

function getHashPageId(): string | null {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  return hash || null;
}

export function useSmartDashApp() {
  const [demoUsers, setDemoUsers] = useState<IDemoUser[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => Boolean(getStoredToken()));
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [globalElements, setGlobalElements] = useState<IGlobalElements | null>(null);
  const [activePage, setActivePage] = useState<IPage | null>(null);
  const [activeNavId, setActiveNavId] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isBooting, setIsBooting] = useState(false);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Global filter & RBAC drill-down state
  const [dateRange, setDateRange] = useState<DateRangeKey>('30D');
  const [countryCode, setCountryCode] = useState<string | null>(null);
  const [storeId, setStoreId] = useState<string | null>(null);

  const pageAbortRef = useRef<AbortController | null>(null);

  // Load demo users for Sign-In screen
  useEffect(() => {
    const controller = new AbortController();
    fetchDemoUsers(controller.signal)
      .then((users) => {
        if (!controller.signal.aborted) setDemoUsers(users);
      })
      .catch(() => {
        // ignore if unmounted or offline
      });
    return () => controller.abort();
  }, []);

  const loadPage = useCallback(async (navId: string, data?: Record<string, unknown>) => {
    const pageId = typeof data?.pageId === 'string' ? data.pageId : navId;

    pageAbortRef.current?.abort();
    const controller = new AbortController();
    pageAbortRef.current = controller;

    setActiveNavId(navId);
    setIsPageLoading(true);
    setError(null);

    if (window.location.hash !== `#/${pageId}`) {
      window.history.pushState(null, '', `#/${pageId}`);
    }

    try {
      const pageJson = await fetchPageStructure(pageId, controller.signal);
      if (!controller.signal.aborted) {
        setActivePage(pageJson);
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (!controller.signal.aborted) {
        setError(err instanceof Error ? err.message : 'Failed to load page');
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsPageLoading(false);
      }
    }
  }, []);

  // Call 1 -> Call 2 boot whenever authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setGlobalElements(null);
      setActivePage(null);
      setIsBooting(false);
      return;
    }

    const bootController = new AbortController();
    setIsBooting(true);
    setError(null);

    fetchGlobalElements(bootController.signal)
      .then((config) => {
        if (bootController.signal.aborted) return;
        setGlobalElements(config);

        const userTheme = config.user?.preferences?.theme;
        if (userTheme === 'dark' || userTheme === 'light') {
          setTheme(userTheme);
        }

        // Seed initial drill-down scope from user's RBAC assignment
        setCountryCode(config.user?.assignedCountry ?? null);
        setStoreId(config.user?.assignedStoreId ?? null);

        const hashPageId = getHashPageId();
        const hashItem = hashPageId ? findNavItemByPageId(config.header.nav, hashPageId) : undefined;
        const startItem = hashItem ?? findNavItemById(config.header.nav, config.header.start);

        const initialNavId = startItem?.id ?? config.header.start;
        const initialData = startItem?.data;

        void loadPage(initialNavId, initialData);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        // Expired or invalid session token: drop back to Sign-In
        setStoredToken(null);
        setIsAuthenticated(false);
        setAuthError(err instanceof Error ? err.message : 'Session expired');
      })
      .finally(() => {
        if (!bootController.signal.aborted) {
          setIsBooting(false);
        }
      });

    return () => {
      bootController.abort();
      pageAbortRef.current?.abort();
    };
  }, [isAuthenticated, loadPage]);

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    if (!globalElements) return;
    const onHashChange = () => {
      const hashPageId = getHashPageId();
      if (!hashPageId) return;
      const matched = findNavItemByPageId(globalElements.header.nav, hashPageId);
      if (matched) {
        void loadPage(matched.id, matched.data);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [globalElements, loadPage]);

  const signIn = useCallback(async (email: string, password: string) => {
    setIsAuthLoading(true);
    setAuthError(null);
    try {
      await loginWithEmail(email, password);
      window.location.hash = '';
      setIsAuthenticated(true);
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed');
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    pageAbortRef.current?.abort();
    await logoutSession();
    setIsAuthenticated(false);
    setGlobalElements(null);
    setActivePage(null);
    setCountryCode(null);
    setStoreId(null);
    window.location.hash = '';
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return {
    demoUsers,
    isAuthenticated,
    isAuthLoading,
    authError,
    signIn,
    signOut,
    globalElements,
    activePage,
    activeNavId,
    theme,
    toggleTheme,
    isBooting,
    isPageLoading,
    error,
    loadPage,
    dateRange,
    setDateRange,
    countryCode,
    setCountryCode,
    storeId,
    setStoreId,
  };
}
