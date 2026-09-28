"use client";

import styles from "./Integrations.module.css";

interface IntegrationHeaderProps {
  connectedCount: number;
  totalCount: number;
  refreshing: boolean;
  onRefresh: () => void;
}

export default function IntegrationHeader({
  connectedCount,
  totalCount,
  refreshing,
  onRefresh,
}: IntegrationHeaderProps) {
  return (
    <section className={styles.pageHeading}>
      <div className={styles.headingContent}>
        <span className={styles.eyebrow}>CONNECTED SERVICES</span>

        <h1>Bring your work together.</h1>

        <p>
          Connect the services you use so MASS can work with your
          workspace data and execute approved workflows.
        </p>
      </div>

      <div className={styles.headingActions}>
        <span className={styles.connectionSummary}>
          <span className={styles.connectionDot} />
          {connectedCount} of {totalCount} connected
        </span>

        <button
          type="button"
          className={styles.refreshButton}
          onClick={onRefresh}
          disabled={refreshing}
        >
          <span aria-hidden="true">↻</span>
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>
    </section>
  );
}