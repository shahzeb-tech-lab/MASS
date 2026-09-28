"use client";

import type { Integration } from "@/types/integration";
import IntegrationCard from "./IntegrationCard";
import styles from "./Integrations.module.css";

interface IntegrationGridProps {
  integrations: Integration[];
  actionId: string | null;
  onConnect: (id: string) => void;
  onDisconnect: (id: string) => void;
}

export default function IntegrationGrid({
  integrations,
  actionId,
  onConnect,
  onDisconnect,
}: IntegrationGridProps) {
  if (integrations.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>+</div>

        <h3>No integrations available</h3>

        <p>
          There are currently no integrations available for this workspace.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.integrationGrid}>
      {integrations.map((integration) => (
        <IntegrationCard
          key={integration.id}
          integration={integration}
          actionLoading={actionId === integration.id}
          onConnect={onConnect}
          onDisconnect={onDisconnect}
        />
      ))}
    </div>
  );
}