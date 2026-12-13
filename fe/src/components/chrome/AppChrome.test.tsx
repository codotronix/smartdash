import { describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import { clickElement, renderElement } from '../../test/renderHelper';
import { AppHeader } from './AppHeader';
import { AppFooter } from './AppFooter';
import type { IGlobalElements } from '../../types/global';

const MOCK_GLOBALS: IGlobalElements = {
  header: {
    brandTitle: 'SmartDash Test',
    showSearchbar: true,
    start: 'nav-1',
    nav: [
      { id: 'nav-1', title: 'Overview', type: 'callbackFn', value: 'loadPage', data: { pageId: 'p1' }, badge: 'New' },
      {
        id: 'nav-2',
        title: 'Group',
        type: 'nesting',
        value: [
          { id: 'nav-2a', title: 'Sub Page', type: 'callbackFn', value: 'loadPage', data: { pageId: 'p2' } },
          { id: 'nav-2b', title: 'External', type: 'link', value: 'https://example.com' },
        ],
      },
      { id: 'nav-3', title: 'Docs', type: 'link', value: '/docs' },
    ],
  },
  footer: {
    copyrightInfo: '© Test Corp',
    links: [
      { id: 'f1', title: 'Home', type: 'callbackFn', value: 'loadPage', data: { pageId: 'p1' } },
      { id: 'f2', title: 'Repo', type: 'link', value: 'https://github.com' },
    ],
  },
  user: {
    name: 'Alex Morgan',
    avatar: '',
    role: 'Admin',
    preferences: { theme: 'light' },
  },
};

describe('AppHeader & AppFooter', () => {
  it('handles top-level callbacks, nested dropdowns, theme toggle, search, and mobile drawer', async () => {
    const loadPage = vi.fn();
    const onToggleTheme = vi.fn();
    const onSearch = vi.fn();

    const { container, unmount } = await renderElement(
      <AppHeader
        header={MOCK_GLOBALS.header}
        user={MOCK_GLOBALS.user}
        activeNavId="nav-2a"
        theme="light"
        onToggleTheme={onToggleTheme}
        onSearch={onSearch}
        callbacks={{ loadPage }}
      />,
    );

    expect(container.textContent).toContain('SmartDash Test');
    expect(container.textContent).toContain('AM');

    // Click Overview callback
    const overviewBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Overview'),
    );
    await clickElement(overviewBtn ?? null);
    expect(loadPage).toHaveBeenCalledWith('nav-1', { pageId: 'p1' });

    // Open nested dropdown and click child
    const groupBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Group'),
    );
    await clickElement(groupBtn ?? null);
    const subBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Sub Page'),
    );
    await clickElement(subBtn ?? null);
    expect(loadPage).toHaveBeenCalledWith('nav-2a', { pageId: 'p2' });

    // Theme toggle
    const themeBtn = container.querySelector('button[aria-label*="Switch to dark mode"]');
    await clickElement(themeBtn);
    expect(onToggleTheme).toHaveBeenCalledTimes(1);

    // Search form submit
    const form = container.querySelector('form');
    await act(async () => {
      form?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    expect(onSearch).toHaveBeenCalled();

    // Mobile menu toggle
    const mobileBtn = container.querySelector('button[aria-label="Open navigation menu"]');
    await clickElement(mobileBtn);
    expect(container.querySelector('nav[aria-label="Mobile navigation"]')).not.toBeNull();

    await unmount();
  });

  it('renders AppFooter links and invokes callbackFn', async () => {
    const loadPage = vi.fn();
    const { container, unmount } = await renderElement(
      <AppFooter footer={MOCK_GLOBALS.footer} callbacks={{ loadPage }} />,
    );

    expect(container.textContent).toContain('© Test Corp');
    const homeBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('Home'),
    );
    await clickElement(homeBtn ?? null);
    expect(loadPage).toHaveBeenCalledWith('f1', { pageId: 'p1' });
    await unmount();
  });
});
