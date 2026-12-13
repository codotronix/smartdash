import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';

export interface RenderResult {
  container: HTMLDivElement;
  rerender: (nextUi: React.ReactElement) => Promise<void>;
  unmount: () => Promise<void>;
}

export async function renderElement(ui: React.ReactElement): Promise<RenderResult> {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root: Root = createRoot(container);

  await act(async () => {
    root.render(ui);
  });

  return {
    container,
    rerender: async (nextUi: React.ReactElement) => {
      await act(async () => {
        root.render(nextUi);
      });
    },
    unmount: async () => {
      await act(async () => {
        root.unmount();
      });
      container.remove();
    },
  };
}

export async function clickElement(el: Element | null): Promise<void> {
  if (!el) throw new Error('Cannot click null element');
  await act(async () => {
    (el as HTMLElement).click();
  });
}
