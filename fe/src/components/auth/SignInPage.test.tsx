import { describe, expect, it, vi } from 'vitest';
import { clickElement, renderElement } from '../../test/renderHelper';
import { SignInPage } from './SignInPage';
import { GlobalFilterBar } from '../chrome/GlobalFilterBar';

describe('SignInPage & GlobalFilterBar', () => {
  it('renders demo user personas and triggers sign-in', async () => {
    const onSignIn = vi.fn();
    const { container, unmount } = await renderElement(
      <SignInPage
        demoUsers={[
          { id: 'u1', email: 'maya.lin@aether.retail', name: 'Maya Lin', title: 'Global CEO', role: 'executive' },
          { id: 'u2', email: 'claire.vance@aether.retail', name: 'Claire Vance', title: 'Store Manager', role: 'store_manager' },
        ]}
        onSignIn={onSignIn}
        error="Invalid credentials"
      />,
    );

    expect(container.textContent).toContain('Invalid credentials');
    const claireBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Claire Vance'),
    );
    await clickElement(claireBtn ?? null);
    expect(onSignIn).toHaveBeenCalledWith('claire.vance@aether.retail', 'demo');
    await unmount();
  });

  it('renders GlobalFilterBar for executive and locked store manager', async () => {
    const onDate = vi.fn();
    const onCountry = vi.fn();
    const onStore = vi.fn();

    const { container, rerender, unmount } = await renderElement(
      <GlobalFilterBar
        dateRange="30D"
        onDateRangeChange={onDate}
        countryCode={null}
        onCountryChange={onCountry}
        storeId={null}
        onStoreChange={onStore}
        scopeOptions={{
          canSelectCountry: true,
          canSelectStore: true,
          countries: [{ code: 'US', name: 'United States', region: 'North America' }],
          stores: [{ id: 'us-nyc-soho', name: 'NYC SoHo Flagship', countryCode: 'US', city: 'New York', format: 'Flagship' }],
        }}
      />,
    );

    expect(container.querySelector('select[aria-label="Filter by country"]')).not.toBeNull();
    expect(container.querySelector('select[aria-label="Select timeline"]')).not.toBeNull();

    await rerender(
      <GlobalFilterBar
        dateRange="7D"
        onDateRangeChange={onDate}
        countryCode="US"
        onCountryChange={onCountry}
        storeId="us-nyc-soho"
        onStoreChange={onStore}
        scopeOptions={{
          canSelectCountry: false,
          canSelectStore: false,
          countries: [{ code: 'US', name: 'United States', region: 'North America' }],
          stores: [{ id: 'us-nyc-soho', name: 'NYC SoHo Flagship', countryCode: 'US', city: 'New York', format: 'Flagship' }],
        }}
      />,
    );

    expect(container.querySelector('select[aria-label="Filter by country"]')).toBeNull();
    expect(container.textContent).toContain('NYC SoHo Flagship');
    await unmount();
  });
});
