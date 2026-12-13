import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { SignInPage } from './SignInPage';

const DEMO_USERS = [
  { id: 'usr-ceo', email: 'maya.lin@aether.retail', name: 'Maya Lin', title: 'Global CEO', role: 'executive', assignedCountry: null, assignedStoreId: null },
  { id: 'usr-us-mgr', email: 'elena.rostova@aether.retail', name: 'Elena Rostova', title: 'US Country Director', role: 'country_manager', assignedCountry: 'US', assignedStoreId: null },
  { id: 'usr-de-mgr', email: 'marcus.weber@aether.retail', name: 'Marcus Weber', title: 'Germany Country Director', role: 'country_manager', assignedCountry: 'DE', assignedStoreId: null },
  { id: 'usr-nyc-mgr', email: 'claire.vance@aether.retail', name: 'Claire Vance', title: 'Store Manager · NYC SoHo', role: 'store_manager', assignedCountry: 'US', assignedStoreId: 'us-nyc-soho' },
  { id: 'usr-tok-mgr', email: 'kenji.sato@aether.retail', name: 'Kenji Sato', title: 'Store Manager · Tokyo Shibuya', role: 'store_manager', assignedCountry: 'JP', assignedStoreId: 'jp-tok-shibuya' },
];

const meta = preview.meta({
  component: SignInPage,
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story({
  args: {
    demoUsers: DEMO_USERS,
    onSignIn: fn(),
  },
  play: async ({ args, canvas, userEvent }) => {
    const ceoCard = canvas.getByRole('button', { name: /maya lin/i });
    await userEvent.click(ceoCard);
    await expect(args.onSignIn).toHaveBeenCalledWith('maya.lin@aether.retail', 'demo');
  },
});

export const WithAuthError = meta.story({
  args: {
    demoUsers: DEMO_USERS,
    error: 'Invalid email or password',
    onSignIn: fn(),
  },
});
