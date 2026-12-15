import { useCallback, useEffect, useRef, useState } from 'react';
import {
  fetchAgentHistory,
  resolveHitlProposal,
  sendAgentChatStream,
} from '../services/agentClient';
import type { IAgentMessage, IAgentUiContext } from '../types/agent';

function threadStorageKey(userId: string): string {
  return `smartdash_agent_thread_${userId}`;
}

export function useAiAssistant(
  userId: string | undefined,
  isAuthenticated: boolean,
  onMutatedData?: () => void,
) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<IAgentMessage[]>([]);
  const [threadId, setThreadId] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [statusText, setStatusText] = useState<string | null>(null);
  const [streamingText, setStreamingText] = useState<string>('');

  const abortRef = useRef<AbortController | null>(null);

  // Load persisted thread history for logged-in user
  useEffect(() => {
    if (!isAuthenticated || !userId) {
      abortRef.current?.abort();
      setMessages([]);
      setThreadId(null);
      setIsOpen(false);
      return;
    }

    let savedThreadId: string | null = null;
    try {
      savedThreadId = window.localStorage.getItem(threadStorageKey(userId));
    } catch {
      savedThreadId = null;
    }

    if (!savedThreadId) return;

    setThreadId(savedThreadId);
    const controller = new AbortController();
    fetchAgentHistory(savedThreadId, controller.signal)
      .then((hist) => {
        if (!controller.signal.aborted && hist.length > 0) {
          setMessages(hist);
        }
      })
      .catch(() => {
        // ignore history fetch failure
      });

    return () => controller.abort();
  }, [isAuthenticated, userId]);

  const sendMessage = useCallback(
    async (text: string, uiContext: IAgentUiContext) => {
      const userMsg: IAgentMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: text,
        uiContext,
      };
      setMessages((prev) => [...prev, userMsg]);
      setIsSending(true);
      setStreamingText('');
      setStatusText('Routing request...');

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await sendAgentChatStream(
          { threadId, message: text, uiContext },
          (status) => {
            if (!controller.signal.aborted) setStatusText(status);
          },
          controller.signal,
          (delta) => {
            if (!controller.signal.aborted) setStreamingText((prev) => prev + delta);
          },
        );

        if (controller.signal.aborted) return;

        if (res.threadId && res.threadId !== threadId) {
          setThreadId(res.threadId);
          if (userId) {
            try {
              window.localStorage.setItem(threadStorageKey(userId), res.threadId);
            } catch {
              // ignore storage error
            }
          }
        }

        const assistantMsg: IAgentMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: res.answer,
          toolsCalled: res.toolsCalled,
          groundingStatus: res.groundingStatus,
          hitlProposal: res.hitlProposal,
          uiContext,
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const msg = err instanceof Error ? err.message : 'Assistant request failed';
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            content: `Unable to complete request: ${msg}`,
            groundingStatus: 'blocked',
          },
        ]);
      } finally {
        if (!controller.signal.aborted) {
          setIsSending(false);
          setStatusText(null);
          setStreamingText('');
        }
      }
    },
    [threadId, userId],
  );

  const handleResolveHitl = useCallback(
    async (proposalId: string, decision: 'approved' | 'rejected') => {
      const res = await resolveHitlProposal(proposalId, decision);
      setMessages((prev) =>
        prev.map((m) =>
          m.hitlProposal?.proposalId === proposalId
            ? {
                ...m,
                hitlProposal: { ...m.hitlProposal, status: res.status },
              }
            : m,
        ),
      );
      if (decision === 'approved') {
        onMutatedData?.();
      }
    },
    [onMutatedData],
  );

  const startNewChat = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    setThreadId(null);
    if (userId) {
      try {
        window.localStorage.removeItem(threadStorageKey(userId));
      } catch {
        // ignore
      }
    }
  }, [userId]);

  return {
    isOpen,
    setIsOpen,
    messages,
    isSending,
    statusText,
    streamingText,
    sendMessage,
    handleResolveHitl,
    startNewChat,
  };
}
