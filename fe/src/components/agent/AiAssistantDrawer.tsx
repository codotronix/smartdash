import React, { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Compass,
  Loader2,
  Send,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import type { IAgentMessage, IAgentUiContext } from '../../types/agent';
import { ChatMarkdown } from './ChatMarkdown';

export interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  assistantName?: string;
  messages: IAgentMessage[];
  uiContext: IAgentUiContext;
  userRoleKey?: string;
  isSending?: boolean;
  statusText?: string | null;
  streamingText?: string;
  onSendMessage: (message: string) => Promise<void> | void;
  onResolveHitl?: (proposalId: string, decision: 'approved' | 'rejected') => Promise<void> | void;
  onNewChat?: () => void;
}

function getSuggestedPrompts(pageId: string, roleKey?: string): string[] {
  if (roleKey === 'store_manager') {
    return [
      'How is my store performing vs. the prior period?',
      'Are any cameras or RFID sensors degraded here?',
      'What does Checkout Queue SLA mean on this page?',
    ];
  }
  if (pageId === 'warehouse-inventory') {
    return [
      'Which SKUs are at critical risk of stockout?',
      'Draft a transfer of 800 units of AET-402 from wh-us-newark to wh-de-rotterdam',
      'Compare hub parcel volume over this timeline',
    ];
  }
  if (pageId === 'store-intelligence') {
    return [
      'Which stores have degraded RFID or camera health?',
      'When are peak footfall hours across this scope?',
      'Explain the Footfall vs. Revenue scatter chart',
    ];
  }
  return [
    'Summarize revenue and AOV trends for this scope',
    'Compare store performance and highlight any lagging locations',
    'How do timeline filters and role scoping work in SmartDash?',
  ];
}

const GROUNDING_BADGE: Record<string, { label: string; className: string }> = {
  grounded: {
    label: 'Grounded in SQLite',
    className: 'bg-[var(--sd-positive-soft)] text-[var(--sd-positive)]',
  },
  rbac_enforced: {
    label: 'RBAC Enforced',
    className: 'bg-[var(--sd-warning-soft)] text-[var(--sd-warning)]',
  },
  blocked: {
    label: 'Guardrail Blocked',
    className: 'bg-[var(--sd-negative-soft)] text-[var(--sd-negative)]',
  },
  abstained: {
    label: 'Verified Abstention',
    className: 'bg-[var(--sd-info-soft)] text-[var(--sd-info)]',
  },
  illustrative: {
    label: 'Illustrative Example',
    className: 'bg-[var(--sd-warning-soft)] text-[var(--sd-warning)]',
  },
  static_demo: {
    label: 'Static Showcase',
    className: 'bg-[var(--sd-bg-subtle)] text-[var(--sd-text-secondary)]',
  },
};

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({
  isOpen,
  onClose,
  assistantName = 'Ana',
  messages,
  uiContext,
  userRoleKey,
  isSending = false,
  statusText = null,
  streamingText = '',
  onSendMessage,
  onResolveHitl,
  onNewChat,
}) => {
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const suggestions = getSuggestedPrompts(uiContext.pageId, userRoleKey);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    setInput('');
    void onSendMessage(trimmed);
  };

  return (
    <aside
      aria-label={`${assistantName} AI Assistant`}
      className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col border-l border-[var(--sd-border)] bg-[var(--sd-bg-card)] shadow-2xl"
    >
      <header className="flex items-center justify-between border-b border-[var(--sd-border)] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--sd-accent-soft)] text-[var(--sd-accent)]">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-[var(--sd-text-primary)]">
              {assistantName} · AI Analyst
            </h2>
            <p className="text-[11px] text-[var(--sd-text-muted)]">
              LangGraph · RBAC-Scoped · Grounded
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {onNewChat && messages.length > 0 && (
            <button
              type="button"
              onClick={onNewChat}
              className="rounded-md border border-[var(--sd-border)] px-2 py-1 text-[11px] font-medium text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)]"
            >
              New chat
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI assistant"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[var(--sd-text-muted)] hover:bg-[var(--sd-bg-subtle)] hover:text-[var(--sd-text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="flex items-center gap-2 border-b border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/60 px-4 py-2 text-[11px] text-[var(--sd-text-secondary)]">
        <Compass className="h-3.5 w-3.5 shrink-0 text-[var(--sd-accent)]" />
        <span className="truncate">
          Context: <strong>{uiContext.pageTitle ?? uiContext.pageId}</strong> · {uiContext.dateRange}
          {uiContext.storeId
            ? ` · ${uiContext.storeId}`
            : uiContext.countryCode
              ? ` · ${uiContext.countryCode}`
              : ' · Global'}
        </span>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="space-y-4 py-2">
            <div className="rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/50 p-3.5 text-xs leading-relaxed text-[var(--sd-text-secondary)]">
              Hi, I&apos;m <strong>{assistantName}</strong> — your SmartDash analytics assistant.
              Ask me about the stores in your authorized scope, telemetry anomalies, warehouse
              stockouts, or how SmartDash works. Switching pages keeps our chat active and
              automatically updates my page context.
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--sd-text-muted)]">
                Suggested for this page
              </p>
              <div className="flex flex-col gap-2">
                {suggestions.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isSending}
                    onClick={() => void onSendMessage(prompt)}
                    className="flex items-start gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-card)] px-3 py-2 text-left text-xs text-[var(--sd-text-primary)] transition-colors hover:border-[var(--sd-accent)] hover:bg-[var(--sd-accent-soft)]/30"
                  >
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--sd-accent)]" />
                    <span>{prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.role === 'user';
            const badge = msg.groundingStatus
              ? GROUNDING_BADGE[msg.groundingStatus]
              : undefined;

            return (
              <div
                key={msg.id}
                className={`flex flex-col gap-1.5 ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    isUser
                      ? 'bg-[var(--sd-accent)] text-white'
                      : 'border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/60 text-[var(--sd-text-primary)]'
                  }`}
                >
                  <ChatMarkdown content={msg.content} isUser={isUser} />
                </div>

                {!isUser && (badge || (msg.toolsCalled && msg.toolsCalled.length > 0)) && (
                  <div className="flex max-w-[90%] flex-wrap items-center gap-1.5">
                    {badge && (
                      <span
                        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium ${badge.className}`}
                      >
                        <ShieldCheck className="h-3 w-3" />
                        {badge.label}
                      </span>
                    )}
                    {msg.toolsCalled?.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 rounded bg-[var(--sd-bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--sd-text-muted)]"
                      >
                        <Wrench className="h-2.5 w-2.5" />
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {!isUser && msg.hitlProposal && (
                  <div className="w-full max-w-[92%] rounded-xl border border-[var(--sd-border-strong)] bg-[var(--sd-bg-card)] p-3 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[var(--sd-text-primary)]">
                        HITL Approval · Inventory Transfer
                      </span>
                      <span className="rounded bg-[var(--sd-warning-soft)] px-1.5 py-0.5 text-[10px] font-medium uppercase text-[var(--sd-warning)]">
                        {msg.hitlProposal.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--sd-text-secondary)]">
                      Move <strong className="tabular-nums">{msg.hitlProposal.quantity}</strong> units
                      of <strong>{msg.hitlProposal.sku}</strong> from{' '}
                      <strong>{msg.hitlProposal.fromWarehouse}</strong> →{' '}
                      <strong>{msg.hitlProposal.toWarehouse}</strong>.
                    </p>
                    {msg.hitlProposal.status === 'pending' && onResolveHitl && (
                      <div className="mt-2.5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            void onResolveHitl(msg.hitlProposal!.proposalId, 'approved')
                          }
                          className="inline-flex items-center gap-1 rounded-md bg-[var(--sd-positive)] px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-90"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Approve &amp; Execute
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void onResolveHitl(msg.hitlProposal!.proposalId, 'rejected')
                          }
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--sd-border-strong)] px-2.5 py-1 text-[11px] font-medium text-[var(--sd-text-secondary)] hover:bg-[var(--sd-bg-subtle)]"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}

        {isSending && streamingText && (
          <div className="flex flex-col items-start gap-1.5">
            <div className="max-w-[90%] rounded-xl border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/60 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--sd-text-primary)]">
              <ChatMarkdown content={streamingText} isUser={false} />
            </div>
          </div>
        )}

        {isSending && (
          <div className="flex items-center gap-2 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)]/50 px-3 py-2 text-xs text-[var(--sd-text-secondary)]">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--sd-accent)]" />
            <span>{statusText ?? 'Analyzing telemetry...'}</span>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t border-[var(--sd-border)] bg-[var(--sd-bg-card)] p-3"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask ${assistantName} about metrics, stores, stockouts, or UI...`}
            aria-label={`Ask ${assistantName}`}
            className="h-9 flex-1 rounded-lg border border-[var(--sd-border)] bg-[var(--sd-bg-subtle)] px-3 text-xs text-[var(--sd-text-primary)] placeholder:text-[var(--sd-text-muted)] focus:border-[var(--sd-accent)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSending || !input.trim()}
            aria-label="Send message"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--sd-accent)] text-white transition-colors hover:bg-[var(--sd-accent-hover)] disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>
    </aside>
  );
};
