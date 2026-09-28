"use client";

import { useCallback, useEffect, useState } from "react";

import {
  deleteMemory,
  getMemories,
  getRagStatus,
} from "@/services/rag";

import type {
  RagStatus,
  UserMemory,
} from "@/types/rag";

interface UseRagResult {
  memories: UserMemory[];
  status: RagStatus | null;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  removeMemory: (memoryId: string) => Promise<void>;
}

export function useRag(): UseRagResult {
  const [memories, setMemories] = useState<UserMemory[]>([]);
  const [status, setStatus] = useState<RagStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [memoryData, ragStatus] = await Promise.all([
        getMemories(),
        getRagStatus(),
      ]);

      setMemories(memoryData);
      setStatus(ragStatus);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to load RAG data.";

      setError(message);
      setMemories([]);
      setStatus(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const removeMemory = useCallback(
    async (memoryId: string) => {
      await deleteMemory(memoryId);

      setMemories((current) =>
        current.filter((memory) => memory.id !== memoryId),
      );
    },
    [],
  );

  return {
    memories,
    status,
    loading,
    error,
    refresh,
    removeMemory,
  };
}