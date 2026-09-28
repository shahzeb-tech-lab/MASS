"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import styles from "./Dashboard.module.css";

interface Automation {
  id: string;
  name: string;
  description?: string | null;
  status: "active" | "paused" | "draft";
  trigger: string;
  actions: string[];
  useRagContext: boolean;
}

interface AutomationResponse {
  automations: Automation[];
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

const triggerLabels: Record<string, string> = {
  email_received: "Email received",
  calendar_event: "Calendar event",
  task_created: "Task created",
  schedule: "Schedule",
  manual: "Manual",
};

const actionLabels: Record<string, string> = {
  create_task: "Create task",
  send_email: "Send email",
  create_calendar_event: "Create event",
  update_task: "Update task",
  run_ai: "Run AI",
  notify: "Notification",
};

export default function ActiveAutomations() {
  const [automations, setAutomations] = useState<
    Automation[]
  >([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadAutomations() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${API_BASE_URL}/api/automations`,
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
            `Automations request failed: ${response.status}`,
          );
        }

        const data =
          (await response.json()) as AutomationResponse;

        if (!cancelled) {
          setAutomations(
            data.automations.filter(
              (automation) =>
                automation.status === "active",
            ),
          );
        }
      } catch (err) {
        if (!cancelled) {
          setAutomations([]);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load automations.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadAutomations();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className={styles.panel}
      aria-labelledby="active-automations-title"
    >
      <div className={styles.panelHeader}>
        <div>
          <span className={styles.sectionEyebrow}>
            AUTOMATIONS
          </span>

          <h2
            id="active-automations-title"
            className={styles.sectionTitle}
          >
            Active automations
          </h2>
        </div>

        <Link
          href="/automations"
          className={styles.panelAction}
        >
          Manage
        </Link>
      </div>

      {loading ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ⚡
          </div>

          <div className={styles.emptyContent}>
            <h3>Loading automations...</h3>

            <p>
              MASS is retrieving your active
              workflows.
            </p>
          </div>
        </div>
      ) : error ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ⚡
          </div>

          <div className={styles.emptyContent}>
            <h3>Automations unavailable</h3>

            <p>
              Connect the MASS backend to load
              your active workflows.
            </p>
          </div>
        </div>
      ) : automations.length === 0 ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ⚡
          </div>

          <div className={styles.emptyContent}>
            <h3>No active automations</h3>

            <p>
              Your enabled workflows will appear
              here when automations are configured.
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.dashboardAutomationList}>
          {automations.map((automation) => (
            <article
              key={automation.id}
              className={styles.dashboardAutomationItem}
            >
              <div
                className={
                  styles.dashboardAutomationIcon
                }
                aria-hidden="true"
              >
                ⚡
              </div>

              <div
                className={
                  styles.dashboardAutomationContent
                }
              >
                <div
                  className={
                    styles.dashboardAutomationTitle
                  }
                >
                  <h3>{automation.name}</h3>

                  <span
                    className={
                      styles.automationStatus
                    }
                  >
                    Active
                  </span>
                </div>

                <div
                  className={
                    styles.dashboardAutomationMeta
                  }
                >
                  <span>
                    When:{" "}
                    {triggerLabels[
                      automation.trigger
                    ] ??
                      automation.trigger}
                  </span>

                  {automation.actions.length >
                    0 && (
                    <span>
                      Then:{" "}
                      {automation.actions
                        .map(
                          (action) =>
                            actionLabels[action] ??
                            action,
                        )
                        .join(", ")}
                    </span>
                  )}

                  {automation.useRagContext && (
                    <span>RAG context</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}