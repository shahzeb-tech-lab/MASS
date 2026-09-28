"use client";

import { useCallback, useState } from "react";

import {
  sendAssistantMessage,
} from "@/services/assistant";

import type {
  AssistantMessage,
} from "@/types/assistant";

interface UseAssistantReturn {
  messages: AssistantMessage[];
  loading: boolean;
  error: string;
  sendMessage: (content: string) => Promise<void>;
  clearConversation: () => void;
  clearError: () => void;
}

export function useAssistant(): UseAssistantReturn {
  const [messages, setMessages] = useState<
    AssistantMessage[]
  >([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmedContent = content.trim();

      if (!trimmedContent || loading) {
        return;
      }

      setError("");

      const userMessage: AssistantMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmedContent,
        createdAt: new Date().toISOString(),
      };

      const nextHistory = [
        ...messages,
        userMessage,
      ];

      setMessages(nextHistory);
      setLoading(true);

      try {
        const assistantMessage =
          await sendAssistantMessage(
            nextHistory,
          );

        setMessages((currentMessages) => [
          ...currentMessages,
          assistantMessage,
        ]);
      } catch (requestError) {
        const errorMessage =
          requestError instanceof Error
            ? requestError.message
            : "Unable to connect to MASS.";

        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [messages, loading],
  );

  const clearConversation = useCallback(() => {
    setMessages([]);
    setError("");
  }, []);

  const clearError = useCallback(() => {
    setError("");
  }, []);

  return {
    messages,
    loading,
    error,
    sendMessage,
    clearConversation,
    clearError,
  };
}