import { useMemo, useState } from 'react';
import { SignInPage } from './components/auth/SignInPage';
import { AppFooter } from './components/chrome/AppFooter';
import { AppHeader } from './components/chrome/AppHeader';
import { GlobalFilterBar } from './components/chrome/GlobalFilterBar';
import { PageRenderer } from './components/page/PageRenderer';
import { useSmartDashApp } from './hooks/useSmartDashApp';
import { fetchBatchedComponentData } from './services/apiClient';
import type { NavCallbackFn } from './types/global';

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
    }),
    [dateRange, countryCode, storeId],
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
    </div>
  );
}

export default App;
