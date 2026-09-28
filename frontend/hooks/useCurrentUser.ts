"use client";

import { useCallback, useEffect, useState } from "react";

import { getCurrentUser } from "@/services/auth";
import type { UserProfile } from "@/types/user";

interface UseCurrentUserResult {
  user: UserProfile | null;
  authenticated: boolean;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useCurrentUser(): UseCurrentUserResult {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await getCurrentUser();

      setUser(result.user);
      setAuthenticated(result.authenticated);
    } catch (err) {
      setUser(null);
      setAuthenticated(false);

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load current user.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    user,
    authenticated,
    loading,
    error,
    refresh,
  };
}