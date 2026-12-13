import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import globalElementsJson from '../../../../synthetic-data/global-elements.json';
import type { IGlobalElements } from '../../types/global';
import { AppFooter } from './AppFooter';

const globalConfig = globalElementsJson as unknown as IGlobalElements;

const meta = preview.meta({
  component: AppFooter,
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story({
  args: {
    footer: globalConfig.footer,
    callbacks: {
      loadPage: fn(),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const execBtn = canvas.getByRole('button', { name: /executive overview/i });
    await userEvent.click(execBtn);
    await expect(args.callbacks?.loadPage).toHaveBeenCalled();
  },
});
