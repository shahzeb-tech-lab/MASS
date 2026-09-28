"use client";

import { useCallback, useEffect, useState } from "react";
import {
  connectIntegration,
  disconnectIntegration,
  getIntegrations,
} from "@/services/integrations";
import type { Integration } from "@/types/integration";

interface UseIntegrationsResult {
  integrations: Integration[];
  loading: boolean;
  refreshing: boolean;
  actionId: string | null;
  error: string | null;
  refresh: () => Promise<void>;
  connect: (integrationId: string) => Promise<string | null>;
  disconnect: (integrationId: string) => Promise<void>;
}

export function useIntegrations(): UseIntegrationsResult {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadIntegrations = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError(null);

      const data = await getIntegrations();

      setIntegrations(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load integrations.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadIntegrations();
  }, [loadIntegrations]);

  const connect = useCallback(
    async (integrationId: string) => {
      try {
        setActionId(integrationId);
        setError(null);

        const result = await connectIntegration(integrationId);

        if (result.authorizationUrl) {
          window.location.assign(result.authorizationUrl);
          return result.authorizationUrl;
        }

        if (result.integration) {
          setIntegrations((current) =>
            current.map((integration) =>
              integration.id === integrationId
                ? result.integration
                : integration,
            ),
          );
        }

        return null;
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to connect this integration.",
        );

        return null;
      } finally {
        setActionId(null);
      }
    },
    [],
  );

  const disconnect = useCallback(async (integrationId: string) => {
    try {
      setActionId(integrationId);
      setError(null);

      const updated = await disconnectIntegration(integrationId);

      setIntegrations((current) =>
        current.map((integration) =>
          integration.id === integrationId ? updated : integration,
        ),
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to disconnect this integration.",
      );
    } finally {
      setActionId(null);
    }
  }, []);

  return {
    integrations,
    loading,
    refreshing,
    actionId,
    error,
    refresh: () => loadIntegrations(true),
    connect,
    disconnect,
  };
}