"use client";

import { useCallback, useEffect, useState } from "react";

import {
  getAiActions,
  getAiAction,
} from "@/services/ai-actions";

import type {
  AiAction,
  AiActionResponse,
  AiActionStatus,
} from "@/types/ai-actions";

interface UseAiActionsResult {
  actions: AiAction[];
  summary: AiActionResponse["summary"] | null;

  loading: boolean;
  error: string | null;

  refresh: () => Promise<void>;
  getAction: (actionId: string) => Promise<AiAction>;
}

export function useAiActions(
  status?: AiActionStatus,
): UseAiActionsResult {
  const [actions, setActions] = useState<AiAction[]>([]);
  const [summary, setSummary] =
    useState<AiActionResponse["summary"] | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await getAiActions(status);

      setActions(result.actions);
      setSummary(result.summary);
    } catch (err) {
      setActions([]);
      setSummary(null);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load AI actions.",
      );
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const getAction = useCallback(
    async (actionId: string) => {
      return getAiAction(actionId);
    },
    [],
  );

  return {
    actions,
    summary,
    loading,
    error,
    refresh,
    getAction,
  };
}