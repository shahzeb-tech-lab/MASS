"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./Dashboard.module.css";

interface RagDashboardData {
  enabled: boolean;
  connected: boolean;
  memoryCount: number;
  indexedSourceCount: number;
  lastRetrievalAt?: string | null;
  sourceTypes: string[];
}

interface RagDashboardResponse {
  rag: RagDashboardData;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export default function RagContext() {
  const [rag, setRag] =
    useState<RagDashboardData | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadRagDashboard() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/rag/dashboard`,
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
            `RAG dashboard request failed: ${response.status}`,
          );
        }

        const data =
          (await response.json()) as RagDashboardResponse;

        if (!cancelled) {
          setRag(data.rag);
        }
      } catch (err) {
        if (!cancelled) {
          setRag(null);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load RAG status.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadRagDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  const statusLabel = loading
    ? "Checking..."
    : error
      ? "Unavailable"
      : rag?.connected
        ? "Connected"
        : rag?.enabled
          ? "Enabled"
          : "Not enabled";

  const statusDescription = loading
    ? "Checking your RAG and memory connection."
    : error
      ? "RAG status could not be retrieved from the MASS backend."
      : rag?.connected
        ? "Relevant user context can be retrieved for AI workflows."
        : rag?.enabled
          ? "RAG is enabled but the retrieval service is not currently connected."
          : "RAG and memory retrieval are not currently enabled.";

  return (
    <section
      className={styles.panel}
      aria-labelledby="rag-context-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            AI CONTEXT
          </span>

          <h2
            id="rag-context-title"
            className={styles.sectionTitle}
          >
            RAG & Memory
          </h2>
        </div>

        <Link
          href="/rag-memory"
          className={styles.panelAction}
        >
          Manage
        </Link>
      </div>

      {loading ? (
        <div className={styles.ragContent}>
          <div className={styles.ragStatus}>
            <div
              className={styles.ragStatusIcon}
              aria-hidden="true"
            >
              ✦
            </div>

            <div className={styles.ragStatusText}>
              <span className={styles.ragStatusLabel}>
                Context retrieval
              </span>

              <strong>Checking RAG status...</strong>

              <p>
                MASS is checking your user-specific
                context and memory retrieval service.
              </p>
            </div>
          </div>
        </div>
      ) : error ? (
        <div className={styles.ragContent}>
          <div className={styles.ragStatus}>
            <div
              className={styles.ragStatusIcon}
              aria-hidden="true"
            >
              !
            </div>

            <div className={styles.ragStatusText}>
              <span className={styles.ragStatusLabel}>
                Context retrieval
              </span>

              <strong>RAG status unavailable</strong>

              <p>
                Connect the MASS backend to retrieve
                your RAG and memory status.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.ragContent}>
          <div className={styles.ragStatus}>
            <div
              className={styles.ragStatusIcon}
              aria-hidden="true"
            >
              ✦
            </div>

            <div className={styles.ragStatusText}>
              <span className={styles.ragStatusLabel}>
                Context retrieval
              </span>

              <strong>{statusLabel}</strong>

              <p>{statusDescription}</p>
            </div>
          </div>

          <div className={styles.ragFeatures}>
            <div className={styles.ragFeature}>
              <span aria-hidden="true">
                ◈
              </span>

              <span>
                User memory
                <small>
                  {rag?.memoryCount ?? 0} memories
                </small>
              </span>
            </div>

            <div className={styles.ragFeature}>
              <span aria-hidden="true">
                ⌕
              </span>

              <span>
                Context retrieval
                <small>
                  {rag?.indexedSourceCount ?? 0} indexed
                  sources
                </small>
              </span>
            </div>

            <div className={styles.ragFeature}>
              <span aria-hidden="true">
                ↗
              </span>

              <span>
                Relevant sources
                <small>
                  {rag?.sourceTypes.length ?? 0} source types
                </small>
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}