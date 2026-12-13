import React, { useState } from 'react';
import { ArrowRight, Building2, Globe2, ShieldCheck, Store } from 'lucide-react';
import type { IDemoUser } from '../../types/global';

export interface SignInPageProps {
  demoUsers: IDemoUser[];
  onSignIn: (email: string, password: string) => Promise<void> | void;
  isLoading?: boolean;
  error?: string | null;
}

const ROLE_ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  executive: Globe2,
  country_manager: Building2,
  store_manager: Store,
};

const ROLE_LABEL: Record<string, string> = {
  executive: 'Global Scope',
  country_manager: 'Country Scope',
  store_manager: 'Store Scope',
};

export const SignInPage: React.FC<SignInPageProps> = ({
  demoUsers,
  onSignIn,
  isLoading = false,
  error = null,
}) => {
  const [email, setEmail] = useState(demoUsers[0]?.email ?? 'maya.lin@aether.retail');
  const [password, setPassword] = useState('demo');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void onSignIn(email, password);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--sd-bg-canvas)] px-4 py-10 text-[var(--sd-text-primary)]">
      <div className="grid w-full max-w-4xl gap-6 lg:grid-cols-5">
        <section className="flex flex-col justify-between rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-card)] p-6 shadow-[var(--sd-shadow-card)] lg:col-span-2">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--sd-accent)] text-xs font-bold text-white">
                SD
              </span>
              <div>
                <h1 className="text-base font-semibold tracking-tight text-[var(--sd-text-primary)]">
                  SmartDash
                </h1>
                <p className="text-xs text-[var(--sd-text-muted)]">Aether Retail Group</p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[var(--sd-text-secondary)]">
              Sign in with your corporate credentials or select a demo role to inspect
              role-scoped page templates, 6-month SQLite telemetry, and hierarchical
              Global → Country → Store drill-downs.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3 pt-2">
              <div>
                <label
                  htmlFor="signin-email"
                  className="block text-xs font-medium text-[var(--sd-text-secondary)]"
                >
                  Work Email
                </label>
                <input
                  id="signin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)] px-3 text-xs text-[var(--sd-text-primary)] focus:border-[var(--sd-accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="signin-password"
                  className="block text-xs font-medium text-[var(--sd-text-secondary)]"
                >
                  Password
                </label>
                <input
                  id="signin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)] px-3 text-xs text-[var(--sd-text-primary)] focus:border-[var(--sd-accent)] focus:outline-none"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-[var(--sd-negative-soft)] bg-[var(--sd-negative-soft)] px-3 py-2 text-xs text-[var(--sd-negative)]"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--sd-accent)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--sd-accent-hover)] disabled:opacity-60"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-[var(--sd-border)] pt-4 text-[11px] text-[var(--sd-text-muted)]">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--sd-positive)]" />
            <span>Demo password for all test accounts is &ldquo;demo&rdquo;</span>
          </div>
        </section>

        <section className="rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-card)] p-6 shadow-[var(--sd-shadow-card)] lg:col-span-3">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-[var(--sd-text-primary)]">
              Quick-Launch Test Personas (RBAC)
            </h2>
            <p className="mt-0.5 text-xs text-[var(--sd-text-muted)]">
              Click any persona below to sign in immediately with their scoped layout &amp; data permissions
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {demoUsers.map((u) => {
              const Icon = ROLE_ICON[u.role] ?? Globe2;
              const scopeTag = ROLE_LABEL[u.role] ?? u.role;
              return (
                <button
                  key={u.id}
                  type="button"
                  disabled={isLoading}
                  onClick={() => {
                    setEmail(u.email);
                    void onSignIn(u.email, 'demo');
                  }}
                  className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/50 p-3.5 text-left transition-colors hover:border-[var(--sd-accent)] hover:bg-[var(--sd-accent-soft)]/40 disabled:opacity-60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--sd-bg-card)] text-[var(--sd-accent)] border border-[var(--sd-border)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[var(--sd-text-primary)]">
                          {u.name}
                        </p>
                        <p className="text-[11px] text-[var(--sd-text-secondary)]">{u.title}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--sd-border)]/70 pt-2 text-[11px]">
                    <span className="rounded bg-[var(--sd-bg-card)] px-1.5 py-0.5 font-medium text-[var(--sd-text-secondary)]">
                      {scopeTag}
                    </span>
                    <span className="font-medium text-[var(--sd-accent)]">Sign in →</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
