
"use client";

import PageContainer from "@/components/layout/PageContainer";
import IntegrationGrid from "@/components/integrations/IntegrationGrid";
import IntegrationHeader from "@/components/integrations/IntegrationHeader";
import { useIntegrations } from "@/hooks/useIntegrations";
import styles from "@/components/integrations/Integrations.module.css";

export default function IntegrationsPage() {
  const {
    integrations,
    loading,
    refreshing,
    actionId,
    error,
    refresh,
    connect,
    disconnect,
  } = useIntegrations();

  const connectedCount = integrations.filter(
    (integration) => integration.connected,
  ).length;

  return (
    <PageContainer>
      <main>
        <IntegrationHeader
          connectedCount={connectedCount}
          totalCount={integrations.length}
          refreshing={refreshing}
          onRefresh={refresh}
        />

        {error && (
          <div className={styles.errorState} role="alert">
            <span>{error}</span>

            <button
              type="button"
              className={styles.errorRetry}
              onClick={() => void refresh()}
            >
              Retry
            </button>
          </div>
        )}

        <section className={styles.integrationSection}>
          <header className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>INTEGRATIONS</span>

              <h2>Services for your workspace</h2>

              <p>
                Connect external services to make them available to MASS
                workflows.
              </p>
            </div>

            <span className={styles.countBadge}>
              {integrations.length}
            </span>
          </header>

          {loading ? (
            <div className={styles.loadingState}>
              <div className={styles.emptyIcon}>···</div>

              <h3>Loading integrations</h3>

              <p>
                Checking the services available for your workspace.
              </p>
            </div>
          ) : (
            <IntegrationGrid
              integrations={integrations}
              actionId={actionId}
              onConnect={(id) => void connect(id)}
              onDisconnect={(id) => void disconnect(id)}
            />
          )}
        </section>
      </main>
    </PageContainer>
  );
}