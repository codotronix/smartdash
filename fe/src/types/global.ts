export type NavItemType = 'link' | 'callbackFn' | 'nesting';

export type DateRangeKey = '7D' | '30D' | '90D' | '6M';

/**
 * Callback handler provided by the frontend app, invoked with the NavItem's id and extra data.
 */
export type NavCallbackFn = (id: string, data?: Record<string, unknown>) => void;

export interface INavItem {
  id: string;
  title: string;
  type: NavItemType;
  /**
   * - 'link': URL string
   * - 'callbackFn': string key matching a callback in the frontend `callbacks` prop map
   * - 'nesting': array of child INavItem entries
   */
  value: string | INavItem[];
  data?: Record<string, unknown>;
  icon?: string;
  badge?: string;
}

export interface IHeader {
  logoSVG?: string;
  brandTitle?: string;
  showSearchbar?: boolean;
  nav: INavItem[];
  start: string;
}

export interface IFooter {
  links: INavItem[];
  copyrightInfo?: string;
}

export interface IUser {
  id?: string;
  email?: string;
  name: string;
  avatar: string;
  role: string;
  roleKey?: 'executive' | 'country_manager' | 'store_manager' | string;
  assignedCountry?: string | null;
  assignedStoreId?: string | null;
  preferences: {
    theme?: 'light' | 'dark';
    [key: string]: unknown;
  };
}

export interface IDemoUser {
  id: string;
  email: string;
  name: string;
  title: string;
  role: string;
  assignedCountry?: string | null;
  assignedStoreId?: string | null;
}

export interface IScopeCountry {
  code: string;
  name: string;
  region: string;
}

export interface IScopeStore {
  id: string;
  name: string;
  countryCode: string;
  city: string;
  format: string;
}

export interface IScopeOptions {
  canSelectCountry: boolean;
  canSelectStore: boolean;
  countries: IScopeCountry[];
  stores: IScopeStore[];
}

export interface IAiChatConfig {
  enabled: boolean;
  name?: string;
}

export interface IGlobalElements {
  header: IHeader;
  footer: IFooter;
  user?: IUser;
  scopeOptions?: IScopeOptions;
  'ai-chat'?: IAiChatConfig;
}
