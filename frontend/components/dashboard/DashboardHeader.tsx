"use client";

import styles from "./Dashboard.module.css";

export default function DashboardHeader() {
  return (
    <header className={styles.dashboardHeader}>
      <div className={styles.headerContent}>
        <div className={styles.headingContent}>
          <span className={styles.eyebrow}>
            MASS WORKSPACE
          </span>

          <h1 className={styles.title}>
            Your workspace
          </h1>

          <p className={styles.subtitle}>
            One System. Every Task. Smarter.
          </p>
        </div>
      </div>
    </header>
  );
}