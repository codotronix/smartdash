import { useCallback, useEffect, useRef, useState } from 'react';
import type { IGlobalElements, INavItem } from '../types/global';
import type { IPage } from '../types/page';
import { fetchGlobalElements, fetchPageStructure } from '../mocks/mockConfigApi';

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
  const [globalElements, setGlobalElements] = useState<IGlobalElements | null>(null);
  const [activePage, setActivePage] = useState<IPage | null>(null);
  const [activeNavId, setActiveNavId] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isBooting, setIsBooting] = useState(true);
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pageAbortRef = useRef<AbortController | null>(null);

  const loadPage = useCallback(
    async (navId: string, data?: Record<string, unknown>) => {
      const pageId = typeof data?.pageId === 'string' ? data.pageId : navId;

      // Cancel any in-flight Call 2 (IPage) or Call 3 (component data)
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
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Failed to load page');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsPageLoading(false);
        }
      }
    },
    [],
  );

  // Call 1: Boot GlobalElements -> resolve start or URL hash -> Call 2: loadPage
  useEffect(() => {
    const bootController = new AbortController();

    fetchGlobalElements(bootController.signal)
      .then((config) => {
        if (bootController.signal.aborted) return;
        setGlobalElements(config);

        const userTheme = config.user?.preferences?.theme;
        if (userTheme === 'dark' || userTheme === 'light') {
          setTheme(userTheme);
        }

        const hashPageId = getHashPageId();
        const startItem = hashPageId
          ? findNavItemByPageId(config.header.nav, hashPageId)
          : findNavItemById(config.header.nav, config.header.start);

        const initialNavId = startItem?.id ?? config.header.start;
        const initialData = startItem?.data ?? (hashPageId ? { pageId: hashPageId } : undefined);

        void loadPage(initialNavId, initialData);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Failed to load application config');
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
  }, [loadPage]);

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    if (!globalElements) return;
    const onHashChange = () => {
      const hashPageId = getHashPageId();
      if (!hashPageId) return;
      const matched = findNavItemByPageId(globalElements.header.nav, hashPageId);
      void loadPage(matched?.id ?? hashPageId, { pageId: hashPageId });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [globalElements, loadPage]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return {
    globalElements,
    activePage,
    activeNavId,
    theme,
    toggleTheme,
    isBooting,
    isPageLoading,
    error,
    loadPage,
  };
}
