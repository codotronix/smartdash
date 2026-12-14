import type { DateRangeKey } from './global';

export interface IAgentUiContext {
  pageId: string;
  pageTitle?: string;
  visibleCards: string[];
  dateRange: DateRangeKey;
  countryCode: string | null;
  storeId: string | null;
}

export interface IHitlProposal {
  proposalId: string;
  type: 'inventory_transfer';
  status: 'pending' | 'approved' | 'rejected';
  sku: string;
  productName?: string;
  fromWarehouse: string;
  toWarehouse: string;
  quantity: number;
  rationale: string;
}

export interface IAgentMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  toolsCalled?: string[];
  groundingStatus?: string | null;
  hitlProposal?: IHitlProposal | null;
  uiContext?: Partial<IAgentUiContext>;
}

export interface IAgentChatResponse {
  threadId: string;
  answer: string;
  toolsCalled: string[];
  groundingStatus: string;
  hitlProposal?: IHitlProposal | null;
}
