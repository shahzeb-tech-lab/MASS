"use client";

import PageContainer from "@/components/layout/PageContainer";
import ProfileSettings from "@/components/settings/ProfileSettings";
import AppearanceSettings from "@/components/settings/AppearanceSettings";
import NotificationSettings from "@/components/settings/NotificationSettings";
import AiPreferences from "@/components/settings/AiPreferences";

import { useSettings } from "@/hooks/useSettings";

import styles from "@/components/settings/Settings.module.css";

export default function SettingsPage() {
  const {
    settings,
    loading,
    saving,
    error,
    update,
    refresh,
  } = useSettings();

  return (
    <PageContainer>
      <main className={styles.page}>
        <header className={styles.pageHeader}>
          <div>
            <span className={styles.eyebrow}>
              WORKSPACE SETTINGS
            </span>

            <h1 className={styles.pageTitle}>
              Make MASS work your way.
            </h1>

            <p className={styles.pageDescription}>
              Configure your workspace appearance,
              notifications and assistant behavior.
            </p>
          </div>

          {settings && (
            <span className={styles.statusBadge}>
              WORKSPACE
            </span>
          )}
        </header>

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

        {loading || !settings ? (
          <div className={styles.loadingState}>
            <span className={styles.loadingIcon}>
              ···
            </span>

            <h2>Loading settings</h2>

            <p>
              Loading your workspace preferences.
            </p>
          </div>
        ) : (
          <section className={styles.settingsGrid}>
            <ProfileSettings />

            <AppearanceSettings
              settings={settings}
              saving={saving}
              onUpdate={(changes) =>
                void update(changes)
              }
            />

            <NotificationSettings
              settings={settings}
              saving={saving}
              onUpdate={(changes) =>
                void update(changes)
              }
            />

            <AiPreferences
              settings={settings}
              saving={saving}
              onUpdate={(changes) =>
                void update(changes)
              }
            />
          </section>
        )}
      </main>
    </PageContainer>
  );
}