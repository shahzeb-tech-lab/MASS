"use client";

import type { Integration } from "@/types/integration";
import styles from "./Integrations.module.css";

interface IntegrationCardProps {
  integration: Integration;
  actionLoading: boolean;
  onConnect: (id: string) => void;
  onDisconnect: (id: string) => void;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getStatusLabel(integration: Integration) {
  if (integration.connected) {
    return "Connected";
  }

  switch (integration.status) {
    case "coming_soon":
      return "Coming soon";

    case "available":
      return "Available";

    case "error":
      return "Connection error";

    case "disconnected":
      return "Disconnected";

    default:
      return "Unavailable";
  }
}

export default function IntegrationCard({
  integration,
  actionLoading,
  onConnect,
  onDisconnect,
}: IntegrationCardProps) {
  const isComingSoon = integration.status === "coming_soon";
  const isAvailable =
    integration.status === "available" ||
    integration.status === "disconnected";

  const statusLabel = getStatusLabel(integration);

  return (
    <article className={styles.integrationCard}>
      <div className={styles.integrationTop}>
        <div className={styles.integrationIcon} aria-hidden="true">
          {getInitials(integration.name)}
        </div>

        <span
          className={`${styles.statusChip} ${
            integration.connected
              ? styles.statusConnected
              : isComingSoon
                ? styles.statusMuted
                : integration.status === "error"
                  ? styles.statusError
                  : styles.statusAvailable
          }`}
        >
          <span className={styles.statusIndicator} />
          {statusLabel}
        </span>
      </div>

      <div className={styles.integrationBody}>
        <div className={styles.integrationTitleRow}>
          <div>
            <h3>{integration.name}</h3>

            <span className={styles.category}>
              {integration.category.replace("_", " ")}
            </span>
          </div>
        </div>

        <p className={styles.description}>{integration.description}</p>

        {integration.connected && integration.accountLabel && (
          <div className={styles.accountInfo}>
            <span>Connected account</span>
            <strong>{integration.accountLabel}</strong>
          </div>
        )}

        {integration.connected && integration.lastSyncedAt && (
          <div className={styles.syncInfo}>
            Last synced {new Date(integration.lastSyncedAt).toLocaleString()}
          </div>
        )}

        <div className={styles.cardFooter}>
          {integration.connected ? (
            <button
              type="button"
              className={styles.disconnectButton}
              disabled={actionLoading}
              onClick={() => onDisconnect(integration.id)}
            >
              {actionLoading ? "Disconnecting..." : "Disconnect"}
            </button>
          ) : (
            <button
              type="button"
              className={
                isAvailable
                  ? styles.connectButton
                  : styles.disabledButton
              }
              disabled={!isAvailable || actionLoading}
              onClick={() => onConnect(integration.id)}
            >
              {actionLoading
                ? "Connecting..."
                : isComingSoon
                  ? "Coming soon"
                  : "Connect"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}