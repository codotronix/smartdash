export type NavItemType = 'link' | 'callbackFn' | 'nesting';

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
  name: string;
  avatar: string;
  role: string;
  preferences: {
    theme?: 'light' | 'dark';
    [key: string]: unknown;
  };
}

export interface IGlobalElements {
  header: IHeader;
  footer: IFooter;
  user?: IUser;
}
