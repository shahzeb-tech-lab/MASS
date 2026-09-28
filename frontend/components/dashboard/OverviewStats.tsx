"use client";

import { useEffect, useState } from "react";

import OverviewCard from "./OverviewCard";
import styles from "./Dashboard.module.css";

interface OverviewStatsData {
  inboxCount: number;
  calendarCount: number;
  taskCount: number;
  automationCount: number;
}

interface OverviewStatsResponse {
  stats: OverviewStatsData;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export default function OverviewStats() {
  const [stats, setStats] =
    useState<OverviewStatsData | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadOverviewStats() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/dashboard/overview`,
          {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (!response.ok) {
          throw new Error(
            `Dashboard overview request failed: ${response.status}`,
          );
        }

        const data =
          (await response.json()) as OverviewStatsResponse;

        if (!cancelled) {
          setStats(data.stats);
        }
      } catch (err) {
        if (!cancelled) {
          setStats(null);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load workspace overview.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadOverviewStats();

    return () => {
      cancelled = true;
    };
  }, []);

  const getValue = (
    value: number | undefined,
  ): number | string => {
    if (loading) {
      return "…";
    }

    if (error || value === undefined) {
      return "—";
    }

    return value;
  };

  return (
    <section
      className={styles.overviewSection}
      aria-labelledby="overview-title"
    >
      <div className={styles.sectionHeading}>
        <div>
          <span className={styles.sectionEyebrow}>
            WORKSPACE OVERVIEW
          </span>

          <h2
            id="overview-title"
            className={styles.sectionTitle}
          >
            At a glance
          </h2>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <OverviewCard
          label="Inbox"
          description="Email activity"
          value={getValue(stats?.inboxCount)}
          icon="✉"
          status={loading ? "Loading" : error ? "Unavailable" : null}
        />

        <OverviewCard
          label="Calendar"
          description="Today's schedule"
          value={getValue(stats?.calendarCount)}
          icon="◷"
          status={loading ? "Loading" : error ? "Unavailable" : null}
        />

        <OverviewCard
          label="Tasks"
          description="Pending work"
          value={getValue(stats?.taskCount)}
          icon="✓"
          status={loading ? "Loading" : error ? "Unavailable" : null}
        />

        <OverviewCard
          label="Automations"
          description="Active workflows"
          value={getValue(stats?.automationCount)}
          icon="⚡"
          status={loading ? "Loading" : error ? "Unavailable" : null}
        />
      </div>

      {error && (
        <p
          role="status"
          className={styles.dashboardDataNotice}
        >
          Workspace overview is unavailable until the
          MASS backend is connected.
        </p>
      )}
    </section>
  );
}