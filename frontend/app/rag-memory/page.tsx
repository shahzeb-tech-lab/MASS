"use client";

import MemoryOverview from "@/components/rag-memory/MemoryOverview";
import MemoryList from "@/components/rag-memory/MemoryList";
import ContextSources from "@/components/rag-memory/ContextSources";
import RetrievalHistory from "@/components/rag-memory/RetrievalHistory";
import RagStatus from "@/components/rag-memory/RagStatus";

import { useRag } from "@/hooks/useRag";

import styles from "@/components/rag-memory/RagMemory.module.css";

export default function RagMemoryPage() {
  const {
    memories,
    status,
    loading,
    error,
    refresh,
  } = useRag();

  const lastUpdated =
    memories.length > 0
      ? memories.reduce((latest, memory) => {
          const currentTime = new Date(memory.updatedAt).getTime();
          const latestTime = latest
            ? new Date(latest).getTime()
            : 0;

          return currentTime > latestTime
            ? memory.updatedAt
            : latest;
        }, null as string | null)
      : null;

  return (
    <section className={styles.page}>
      {/* =========================
          PAGE HEADER
      ========================== */}

      <header className={styles.pageHeader}>
        <div>
          <span className={styles.eyebrow}>
            AI CONTEXT
          </span>

          <h1 className={styles.pageTitle}>
            RAG & Memory
          </h1>

          <p className={styles.pageDescription}>
            Manage the contextual information MASS can retrieve
            for your AI interactions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
        >
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </header>

      {/* =========================
          ERROR
      ========================== */}

      {error && (
        <div
          className={styles.errorState}
          role="alert"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => void refresh()}
          >
            Retry
          </button>
        </div>
      )}

      {/* =========================
          MEMORY OVERVIEW
      ========================== */}

      <MemoryOverview
        totalMemories={loading ? null : memories.length}
        lastUpdated={lastUpdated}
      />

      {/* =========================
          RAG STATUS
      ========================== */}

      <RagStatus status={status} />

      {/* =========================
          CONTEXT SOURCES
      ========================== */}

      <ContextSources />

      {/* =========================
          STORED MEMORIES
      ========================== */}

      <section
        className={styles.panel}
        aria-labelledby="memory-title"
      >
        <div className={styles.panelHeader}>
          <div>
            <span className={styles.eyebrow}>
              USER MEMORY
            </span>

            <h2
              id="memory-title"
              className={styles.title}
            >
              Stored memories
            </h2>
          </div>
        </div>

        <MemoryList memories={memories} />
      </section>

      {/* =========================
          RETRIEVAL HISTORY
      ========================== */}

      <section
        className={styles.panel}
        aria-labelledby="retrieval-title"
      >
        <div className={styles.panelHeader}>
          <div>
            <span className={styles.eyebrow}>
              RETRIEVAL
            </span>

            <h2
              id="retrieval-title"
              className={styles.title}
            >
              Retrieval context
            </h2>

            <p className={styles.statusDescription}>
              Context retrieved by MASS from your available
              memory and workspace sources.
            </p>
          </div>
        </div>

        <RetrievalHistory contexts={[]} />
      </section>
    </section>
  );
}