import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { Bot } from 'lucide-react';
import { AiAssistantDrawer } from './components/agent/AiAssistantDrawer';
import { SignInPage } from './components/auth/SignInPage';
import { AppFooter } from './components/chrome/AppFooter';
import { AppHeader } from './components/chrome/AppHeader';
import { GlobalFilterBar } from './components/chrome/GlobalFilterBar';
import { PageRenderer } from './components/page/PageRenderer';
import { useAiAssistant } from './hooks/useAiAssistant';
import { useSmartDashApp } from './hooks/useSmartDashApp';
import { fetchBatchedComponentData, fetchGlobeStores } from './services/apiClient';
import type { IAgentUiContext } from './types/agent';
import type { NavCallbackFn } from './types/global';
import type { IGlobeStorePoint } from './types/globe';

const StoreGlobeCard = lazy(() =>
  import('./components/globe/StoreGlobeCard').then((m) => ({ default: m.StoreGlobeCard })),
);

export function App() {
  const {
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
  } = useSmartDashApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [refreshNonce, setRefreshNonce] = useState(0);
  const [globeStores, setGlobeStores] = useState<IGlobeStorePoint[]>([]);
  const [isGlobeLoading, setIsGlobeLoading] = useState(false);

  const isLandingPage =
    activePage?.slug === 'executive-overview' || activePage?.slug === 'store-overview';

  useEffect(() => {
    if (!isAuthenticated || !isLandingPage || !globalElements?.user) return;
    const controller = new AbortController();
    setIsGlobeLoading(true);
    fetchGlobeStores(dateRange, globalElements.user, controller.signal)
      .then((res) => {
        if (!controller.signal.aborted) {
          setGlobeStores(Array.isArray(res?.stores) ? res.stores : []);
        }
      })
      .catch(() => {
        // ignore abort or offline errors; card handles empty state cleanly
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsGlobeLoading(false);
        }
      });
    return () => controller.abort();
  }, [isAuthenticated, isLandingPage, dateRange, refreshNonce, globalElements?.user]);

  const handleGlobeSelectStore = useCallback(
    (store: IGlobeStorePoint | null) => {
      if (!globalElements) return;
      if (!store) {
        if (globalElements.scopeOptions?.canSelectStore) {
          setStoreId(globalElements.user?.assignedStoreId ?? null);
        }
        if (globalElements.scopeOptions?.canSelectCountry) {
          setCountryCode(globalElements.user?.assignedCountry ?? null);
        }
        return;
      }
      if (globalElements.scopeOptions?.canSelectCountry) {
        setCountryCode(store.countryCode);
      }
      if (globalElements.scopeOptions?.canSelectStore) {
        setStoreId(store.id);
      }
    },
    [globalElements, setCountryCode, setStoreId],
  );

  const handleDataMutated = useCallback(() => {
    setRefreshNonce((n) => n + 1);
  }, []);

  const ai = useAiAssistant(globalElements?.user?.id, isAuthenticated, handleDataMutated);

  const callbacks = useMemo<Record<string, NavCallbackFn>>(
    () => ({
      loadPage: (id, data) => {
        void loadPage(id, data);
      },
    }),
    [loadPage],
  );

  const filterParams = useMemo(
    () => ({
      dateRange,
      countryCode,
      storeId,
      refreshNonce,
    }),
    [dateRange, countryCode, storeId, refreshNonce],
  );

  const uiContext = useMemo<IAgentUiContext>(
    () => ({
      pageId: activePage?.slug ?? 'executive-overview',
      pageTitle: activePage?.title ?? 'SmartDash',
      visibleCards: activePage
        ? Object.values(activePage.components).map((c) => c.title)
        : [],
      dateRange,
      countryCode,
      storeId,
    }),
    [activePage, dateRange, countryCode, storeId],
  );

  if (!isAuthenticated) {
    return (
      <div data-theme={theme}>
        <SignInPage
          demoUsers={demoUsers}
          onSignIn={signIn}
          isLoading={isAuthLoading}
          error={authError}
        />
      </div>
    );
  }

  if (isBooting || !globalElements) {
    return (
      <div
        data-theme={theme}
        className="flex min-h-screen flex-col items-center justify-center bg-[var(--sd-bg-canvas)] text-[var(--sd-text-primary)]"
      >
        <div className="space-y-3 text-center">
          <div className="mx-auto h-9 w-9 animate-pulse rounded-lg bg-[var(--sd-accent)]" />
          <p className="text-xs font-medium text-[var(--sd-text-muted)]">
            Loading SmartDash workspace...
          </p>
        </div>
      </div>
    );
  }

  const aiEnabled = globalElements['ai-chat']?.enabled ?? false;
  const aiName = globalElements['ai-chat']?.name ?? 'Ana';

  return (
    <div
      data-theme={theme}
      className="flex min-h-screen flex-col bg-[var(--sd-bg-canvas)] text-[var(--sd-text-primary)] transition-colors"
    >
      <AppHeader
        header={globalElements.header}
        user={globalElements.user}
        activeNavId={activeNavId}
        callbacks={callbacks}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSearch={setSearchTerm}
        onSignOut={() => void signOut()}
        onToggleAi={aiEnabled ? () => ai.setIsOpen((prev) => !prev) : undefined}
        aiAssistantName={aiName}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6">
        <GlobalFilterBar
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          countryCode={countryCode}
          onCountryChange={setCountryCode}
          storeId={storeId}
          onStoreChange={setStoreId}
          scopeOptions={globalElements.scopeOptions}
          user={globalElements.user}
        />

        {searchTerm.trim() && (
          <div className="mb-4 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-card)] px-3 py-2 text-xs text-[var(--sd-text-secondary)]">
            Filtering telemetry view for:{' '}
            <strong className="text-[var(--sd-text-primary)]">{searchTerm}</strong>
          </div>
        )}

        {isLandingPage && (
          <div className="mb-5 w-full">
            <Suspense
              fallback={
                <div className="h-[380px] w-full animate-pulse rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]" />
              }
            >
              <StoreGlobeCard
                stores={globeStores}
                selectedStoreId={storeId}
                selectedCountryCode={countryCode}
                onSelectStore={handleGlobeSelectStore}
                theme={theme}
                dateRange={dateRange}
                isLoading={isGlobeLoading && globeStores.length === 0}
              />
            </Suspense>
          </div>
        )}

        {error ? (
          <div
            role="alert"
            className="rounded-xl border border-[var(--sd-negative-soft)] bg-[var(--sd-negative-soft)] p-6 text-sm text-[var(--sd-negative)]"
          >
            {error}
          </div>
        ) : isPageLoading && !activePage ? (
          <div className="space-y-4">
            <div className="h-8 w-64 animate-pulse rounded-lg bg-[var(--sd-bg-subtle)]" />
            <div className="h-48 w-full animate-pulse rounded-xl bg-[var(--sd-bg-subtle)]" />
          </div>
        ) : activePage ? (
          <PageRenderer
            page={activePage}
            fetcher={fetchBatchedComponentData}
            filterParams={filterParams}
            showDebugMeta={true}
          />
        ) : null}
      </main>

      <AppFooter footer={globalElements.footer} callbacks={callbacks} />

      {aiEnabled && !ai.isOpen && (
        <button
          type="button"
          onClick={() => ai.setIsOpen(true)}
          aria-label={`Ask ${aiName}`}
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[var(--sd-accent)] px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[var(--sd-accent-hover)]"
        >
          <Bot className="h-4 w-4" />
          <span>Ask {aiName}</span>
        </button>
      )}

      {aiEnabled && (
        <AiAssistantDrawer
          isOpen={ai.isOpen}
          onClose={() => ai.setIsOpen(false)}
          assistantName={aiName}
          messages={ai.messages}
          uiContext={uiContext}
          userRoleKey={globalElements.user?.roleKey}
          isSending={ai.isSending}
          statusText={ai.statusText}
          streamingText={ai.streamingText}
          onSendMessage={(msg) => ai.sendMessage(msg, uiContext)}
          onResolveHitl={ai.handleResolveHitl}
          onNewChat={ai.startNewChat}
        />
      )}
    </div>
  );
}

export default App;
