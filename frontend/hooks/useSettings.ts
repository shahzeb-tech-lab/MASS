"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getSettings,
  updateSettings,
} from "@/services/settings";
import type { UserSettings } from "@/types/settings";

interface UseSettingsResult {
  settings: UserSettings | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  update: (
    changes: Partial<UserSettings>,
  ) => Promise<void>;
}

export function useSettings(): UseSettingsResult {
  const [settings, setSettings] =
    useState<UserSettings | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] =
    useState<string | null>(null);

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getSettings();

      setSettings(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load settings.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  const update = useCallback(
    async (changes: Partial<UserSettings>) => {
      try {
        setSaving(true);
        setError(null);

        const updated = await updateSettings(changes);

        setSettings(updated);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to save settings.",
        );
      } finally {
        setSaving(false);
      }
    },
    [],
  );

  return {
    settings,
    loading,
    saving,
    error,
    refresh: loadSettings,
    update,
  };
}