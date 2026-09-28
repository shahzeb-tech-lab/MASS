"use client";

import { useCallback, useEffect, useState } from "react";

import {
  createAutomation,
  deleteAutomation,
  getAutomations,
  toggleAutomation,
  updateAutomation,
} from "@/services/automations";

import type {
  Automation,
  AutomationResponse,
  CreateAutomationInput,
  UpdateAutomationInput,
} from "@/types/automation";

interface UseAutomationsResult {
  automations: Automation[];
  summary: AutomationResponse["summary"] | null;

  loading: boolean;
  saving: boolean;
  error: string | null;

  refresh: () => Promise<void>;

  create: (
    data: CreateAutomationInput,
  ) => Promise<Automation | null>;

  update: (
    automationId: string,
    data: UpdateAutomationInput,
  ) => Promise<Automation | null>;

  toggle: (
    automationId: string,
    status: "active" | "paused",
  ) => Promise<Automation | null>;

  remove: (automationId: string) => Promise<void>;
}

export function useAutomations(): UseAutomationsResult {
  const [automations, setAutomations] = useState<
    Automation[]
  >([]);

  const [summary, setSummary] = useState<
    AutomationResponse["summary"] | null
  >(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState<string | null>(
    null,
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await getAutomations();

      setAutomations(result.automations);
      setSummary(result.summary);
    } catch (err) {
      setAutomations([]);
      setSummary(null);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load automations.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = useCallback(
    async (data: CreateAutomationInput) => {
      setSaving(true);
      setError(null);

      try {
        const automation =
          await createAutomation(data);

        setAutomations((current) => [
          automation,
          ...current,
        ]);

        await refresh();

        return automation;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to create automation.",
        );

        return null;
      } finally {
        setSaving(false);
      }
    },
    [refresh],
  );

  const update = useCallback(
    async (
      automationId: string,
      data: UpdateAutomationInput,
    ) => {
      setSaving(true);
      setError(null);

      try {
        const automation =
          await updateAutomation(
            automationId,
            data,
          );

        setAutomations((current) =>
          current.map((item) =>
            item.id === automationId
              ? automation
              : item,
          ),
        );

        await refresh();

        return automation;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to update automation.",
        );

        return null;
      } finally {
        setSaving(false);
      }
    },
    [refresh],
  );

  const toggle = useCallback(
    async (
      automationId: string,
      status: "active" | "paused",
    ) => {
      setSaving(true);
      setError(null);

      try {
        const automation =
          await toggleAutomation(
            automationId,
            status,
          );

        setAutomations((current) =>
          current.map((item) =>
            item.id === automationId
              ? automation
              : item,
          ),
        );

        await refresh();

        return automation;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to update automation status.",
        );

        return null;
      } finally {
        setSaving(false);
      }
    },
    [refresh],
  );

  const remove = useCallback(
    async (automationId: string) => {
      setSaving(true);
      setError(null);

      try {
        await deleteAutomation(automationId);

        setAutomations((current) =>
          current.filter(
            (item) => item.id !== automationId,
          ),
        );

        await refresh();
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to delete automation.",
        );
      } finally {
        setSaving(false);
      }
    },
    [refresh],
  );

  return {
    automations,
    summary,
    loading,
    saving,
    error,
    refresh,
    create,
    update,
    toggle,
    remove,
  };
}