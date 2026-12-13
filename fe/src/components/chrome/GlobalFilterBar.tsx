import React from 'react';
import { Calendar, Globe2, Lock, MapPin } from 'lucide-react';
import type { DateRangeKey, IScopeOptions, IUser } from '../../types/global';

export interface GlobalFilterBarProps {
  dateRange: DateRangeKey;
  onDateRangeChange: (next: DateRangeKey) => void;
  countryCode: string | null;
  onCountryChange: (next: string | null) => void;
  storeId: string | null;
  onStoreChange: (next: string | null) => void;
  scopeOptions?: IScopeOptions;
  user?: IUser;
}

const TIMELINES: Array<{ value: DateRangeKey; label: string }> = [
  { value: '7D', label: 'Last 7 Days' },
  { value: '30D', label: 'Last 30 Days' },
  { value: '90D', label: 'Last 90 Days' },
  { value: '6M', label: 'Last 6 Months (180D)' },
];

export const GlobalFilterBar: React.FC<GlobalFilterBarProps> = ({
  dateRange,
  onDateRangeChange,
  countryCode,
  onCountryChange,
  storeId,
  onStoreChange,
  scopeOptions,
  user,
}) => {
  const canSelectCountry = scopeOptions?.canSelectCountry ?? false;
  const canSelectStore = scopeOptions?.canSelectStore ?? false;
  const countries = scopeOptions?.countries ?? [];
  const allStores = scopeOptions?.stores ?? [];

  const effectiveCountry = countryCode ?? user?.assignedCountry ?? null;
  const filteredStores = effectiveCountry
    ? allStores.filter((s) => s.countryCode === effectiveCountry)
    : allStores;

  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-card)] px-4 py-3 shadow-[var(--sd-shadow-card)]">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sd-text-primary)]">
          <Globe2 className="h-4 w-4 text-[var(--sd-accent)]" />
          Active Scope:
        </span>

        {canSelectCountry ? (
          <select
            aria-label="Filter by country"
            value={countryCode ?? ''}
            onChange={(e) => {
              const nextCountry = e.target.value || null;
              onCountryChange(nextCountry);
              onStoreChange(null);
            }}
            className="h-8 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)] px-2.5 text-xs font-medium text-[var(--sd-text-primary)] focus:border-[var(--sd-accent)] focus:outline-none"
          >
            <option value="">Global (All 4 Countries)</option>
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name} ({c.code})
              </option>
            ))}
          </select>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--sd-text-secondary)]">
            <Lock className="h-3 w-3 text-[var(--sd-text-muted)]" />
            {countries.find((c) => c.code === effectiveCountry)?.name ?? effectiveCountry ?? 'Global'}
          </span>
        )}

        {canSelectStore ? (
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[var(--sd-text-muted)]" />
            <select
              aria-label="Drill down into store"
              value={storeId ?? ''}
              onChange={(e) => onStoreChange(e.target.value || null)}
              className="h-8 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)] px-2.5 text-xs font-medium text-[var(--sd-text-primary)] focus:border-[var(--sd-accent)] focus:outline-none"
            >
              <option value="">
                {effectiveCountry ? `All ${effectiveCountry} Stores (${filteredStores.length})` : `All Global Stores (${filteredStores.length})`}
              </option>
              {filteredStores.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.city})
                </option>
              ))}
            </select>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--sd-accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--sd-accent)]">
            <MapPin className="h-3 w-3" />
            {allStores[0]?.name ?? user?.assignedStoreId ?? 'Assigned Store'}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Calendar className="h-3.5 w-3.5 text-[var(--sd-text-muted)]" />
        <label htmlFor="timeline-select" className="text-xs font-medium text-[var(--sd-text-secondary)]">
          Timeline
        </label>
        <select
          id="timeline-select"
          aria-label="Select timeline"
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value as DateRangeKey)}
          className="h-8 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)] px-2.5 text-xs font-medium text-[var(--sd-text-primary)] focus:border-[var(--sd-accent)] focus:outline-none"
        >
          {TIMELINES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
