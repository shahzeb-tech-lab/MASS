"use client";

import { useEffect, useState } from "react";

import styles from "./Dashboard.module.css";

interface DailyBriefingData {
  summary: string;
  schedule: string;
  importantEmails: string;
  followUps: string;
  priorities: string;
  generatedAt?: string;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export default function DailyBriefing() {
  const [briefing, setBriefing] =
    useState<DailyBriefingData | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadBriefing() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/dashboard/daily-briefing`,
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
            `Daily briefing request failed: ${response.status}`,
          );
        }

        const data =
          (await response.json()) as DailyBriefingData;

        if (!cancelled) {
          setBriefing(data);
        }
      } catch (err) {
        if (!cancelled) {
          setBriefing(null);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load daily briefing.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadBriefing();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className={styles.briefingCard}
      aria-labelledby="daily-briefing-title"
    >
      <div className={styles.briefingHeader}>
        <div className={styles.briefingTitleGroup}>
          <div
            className={styles.briefingIcon}
            aria-hidden="true"
          >
            ✦
          </div>

          <div>
            <span className={styles.sectionEyebrow}>
              AI DAILY BRIEFING
            </span>

            <h2
              id="daily-briefing-title"
              className={styles.sectionTitle}
            >
              Your day at a glance
            </h2>
          </div>
        </div>

        <span className={styles.liveIndicator}>
          <span className={styles.liveDot} />

          {loading
            ? "Preparing"
            : briefing
              ? "AI Ready"
              : "Waiting for data"}
        </span>
      </div>

      <div className={styles.briefingBody}>
        {loading ? (
          <p className={styles.briefingPlaceholder}>
            MASS is preparing your daily briefing
            from your connected workspace context...
          </p>
        ) : error ? (
          <p
            className={styles.briefingPlaceholder}
            role="status"
          >
            Daily briefing is not available yet.
            Connect your workspace data and the
            briefing will appear here.
          </p>
        ) : briefing ? (
          <p className={styles.briefingPlaceholder}>
            {briefing.summary}
          </p>
        ) : (
          <p className={styles.briefingPlaceholder}>
            MASS will summarize your schedule,
            important emails, pending follow-ups,
            and priorities here.
          </p>
        )}
      </div>

      <div className={styles.briefingSections}>
        <div className={styles.briefingItem}>
          <span
            className={styles.briefingItemIcon}
            aria-hidden="true"
          >
            ◷
          </span>

          <div>
            <strong>Schedule</strong>

            <span>
              {loading
                ? "Loading calendar context..."
                : briefing
                  ? briefing.schedule
                  : "Today&apos;s relevant calendar events will appear here."}
            </span>
          </div>
        </div>

        <div className={styles.briefingItem}>
          <span
            className={styles.briefingItemIcon}
            aria-hidden="true"
          >
            ✉
          </span>

          <div>
            <strong>Important emails</strong>

            <span>
              {loading
                ? "Loading email context..."
                : briefing
                  ? briefing.importantEmails
                  : "Important and urgent messages will be surfaced here."}
            </span>
          </div>
        </div>

        <div className={styles.briefingItem}>
          <span
            className={styles.briefingItemIcon}
            aria-hidden="true"
          >
            ✓
          </span>

          <div>
            <strong>Follow-ups</strong>

            <span>
              {loading
                ? "Loading follow-up context..."
                : briefing
                  ? briefing.followUps
                  : "Pending follow-ups identified by MASS will appear here."}
            </span>
          </div>
        </div>

        <div className={styles.briefingItem}>
          <span
            className={styles.briefingItemIcon}
            aria-hidden="true"
          >
            ◆
          </span>

          <div>
            <strong>Priorities</strong>

            <span>
              {loading
                ? "Loading priority context..."
                : briefing
                  ? briefing.priorities
                  : "Your most relevant priorities will be highlighted here."}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}