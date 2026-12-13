import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import globalElementsJson from '../../../../synthetic-data/global-elements.json';
import type { IGlobalElements } from '../../types/global';
import { AppHeader } from './AppHeader';

const globalConfig = globalElementsJson as unknown as IGlobalElements;

const meta = preview.meta({
  component: AppHeader,
  parameters: { layout: 'fullscreen' },
});

export const DefaultWithSearchAndNesting = meta.story({
  args: {
    header: globalConfig.header,
    user: globalConfig.user,
    activeNavId: 'nav-exec',
    theme: 'light',
    onToggleTheme: fn(),
    onSearch: fn(),
    callbacks: {
      loadPage: fn(),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const opsMenu = canvas.getByRole('button', { name: /operations/i });
    await userEvent.click(opsMenu);
    const warehouseBtn = await canvas.findByRole('button', {
      name: /warehouse & inventory/i,
    });
    await userEvent.click(warehouseBtn);
    await expect(args.callbacks?.loadPage).toHaveBeenCalledWith('nav-warehouse', {
      pageId: 'warehouse-inventory',
    });
  },
});

export const WithoutSearchbar = meta.story({
  args: {
    header: {
      ...globalConfig.header,
      showSearchbar: false,
    },
    user: globalConfig.user,
    activeNavId: 'nav-store',
    callbacks: {
      loadPage: fn(),
    },
  },
});
