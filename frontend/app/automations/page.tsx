"use client";

import { useState } from "react";

import PageContainer from "@/components/layout/PageContainer";
import { useAutomations } from "@/hooks/useAutomations";

import type {
  AutomationAction,
  AutomationCondition,
  AutomationStatus,
  AutomationTrigger,
} from "@/types/automation";

import styles from "@/components/automations/Automations.module.css";

const triggerLabels: Record<
  AutomationTrigger,
  string
> = {
  email_received: "Email received",
  calendar_event: "Calendar event",
  task_created: "Task created",
  schedule: "Schedule",
  manual: "Manual trigger",
};

const actionLabels: Record<
  AutomationAction,
  string
> = {
  create_task: "Create task",
  send_email: "Send email",
  create_calendar_event:
    "Create calendar event",
  update_task: "Update task",
  run_ai: "Run AI",
  notify: "Send notification",
};

export default function AutomationsPage() {
  const {
    automations,
    summary,
    loading,
    saving,
    error,
    refresh,
    create,
    toggle,
    remove,
  } = useAutomations();

  const [showBuilder, setShowBuilder] =
    useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] =
    useState("");

  const [trigger, setTrigger] =
    useState<AutomationTrigger>("email_received");

  const [action, setAction] =
    useState<AutomationAction>("run_ai");

  const [useRagContext, setUseRagContext] =
    useState(true);

  const [conditionField, setConditionField] =
    useState("");

  const [conditionValue, setConditionValue] =
    useState("");

  const [builderError, setBuilderError] =
    useState<string | null>(null);

  const resetBuilder = () => {
    setName("");
    setDescription("");
    setTrigger("email_received");
    setAction("run_ai");
    setUseRagContext(true);
    setConditionField("");
    setConditionValue("");
    setBuilderError(null);
  };

  const handleCreate = async () => {
    const trimmedName = name.trim();

    if (!trimmedName) {
      setBuilderError(
        "Enter a workflow name.",
      );
      return;
    }

    const conditions: AutomationCondition[] =
      conditionField.trim() &&
      conditionValue.trim()
        ? [
            {
              id: crypto.randomUUID(),
              field: conditionField.trim(),
              operator: "contains",
              value: conditionValue.trim(),
            },
          ]
        : [];

    const result = await create({
      name: trimmedName,
      description:
        description.trim() || undefined,
      trigger,
      conditions,
      actions: [action],
      useRagContext,
      status: "draft",
    });

    if (result) {
      resetBuilder();
      setShowBuilder(false);
    }
  };

  return (
    <PageContainer>
      <main className={styles.page}>
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              AUTOMATION WORKFLOWS
            </span>

            <h1 className={styles.title}>
              Let routine work run itself.
            </h1>

            <p className={styles.description}>
              Build reusable When → If → Then workflows
              that connect your workspace and AI.
            </p>
          </div>

          <div className={styles.headerActions}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => void refresh()}
              disabled={loading || saving}
            >
              {loading
                ? "Refreshing..."
                : "Refresh"}
            </button>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={() => {
                setShowBuilder(true);
                setBuilderError(null);
              }}
            >
              Create workflow
            </button>
          </div>
        </header>

        {error && (
          <div
            className={styles.error}
            role="alert"
          >
            {error}
          </div>
        )}

        <section
          className={styles.statsGrid}
          aria-label="Automation summary"
        >
          <article className={styles.statCard}>
            <span>Total workflows</span>
            <strong>
              {loading
                ? "—"
                : summary?.total ?? "—"}
            </strong>
          </article>

          <article className={styles.statCard}>
            <span>Active</span>
            <strong>
              {loading
                ? "—"
                : summary?.active ?? "—"}
            </strong>
          </article>

          <article className={styles.statCard}>
            <span>Paused</span>
            <strong>
              {loading
                ? "—"
                : summary?.paused ?? "—"}
            </strong>
          </article>

          <article className={styles.statCard}>
            <span>Drafts</span>
            <strong>
              {loading
                ? "—"
                : summary?.drafts ?? "—"}
            </strong>
          </article>
        </section>

        {showBuilder && (
          <section className={styles.builder}>
            <div className={styles.sectionHeader}>
              <div>
                <span className={styles.eyebrow}>
                  WORKFLOW BUILDER
                </span>

                <h2>
                  Create automation
                </h2>
              </div>

              <button
                type="button"
                className={styles.closeButton}
                onClick={() => {
                  resetBuilder();
                  setShowBuilder(false);
                }}
              >
                Close
              </button>
            </div>

            {builderError && (
              <div className={styles.builderError}>
                {builderError}
              </div>
            )}

            <div className={styles.builderGrid}>
              <label className={styles.field}>
                <span>Workflow name</span>

                <input
                  value={name}
                  onChange={(event) =>
                    setName(event.target.value)
                  }
                  placeholder="Name your workflow"
                />
              </label>

              <label className={styles.field}>
                <span>Description</span>

                <input
                  value={description}
                  onChange={(event) =>
                    setDescription(
                      event.target.value,
                    )
                  }
                  placeholder="Describe what this workflow does"
                />
              </label>
            </div>

            <div className={styles.workflow}>
              <article
                className={`${styles.workflowStep} ${styles.when}`}
              >
                <span className={styles.stepLabel}>
                  WHEN
                </span>

                <h3>Trigger</h3>

                <select
                  value={trigger}
                  onChange={(event) =>
                    setTrigger(
                      event.target
                        .value as AutomationTrigger,
                    )
                  }
                >
                  {Object.entries(
                    triggerLabels,
                  ).map(
                    ([value, label]) => (
                      <option
                        key={value}
                        value={value}
                      >
                        {label}
                      </option>
                    ),
                  )}
                </select>
              </article>

              <article
                className={`${styles.workflowStep} ${styles.ifStep}`}
              >
                <span className={styles.stepLabel}>
                  IF
                </span>

                <h3>Condition</h3>

                <input
                  value={conditionField}
                  onChange={(event) =>
                    setConditionField(
                      event.target.value,
                    )
                  }
                  placeholder="Field, e.g. subject"
                />

                <input
                  value={conditionValue}
                  onChange={(event) =>
                    setConditionValue(
                      event.target.value,
                    )
                  }
                  placeholder="Value to match"
                />
              </article>

              <article
                className={`${styles.workflowStep} ${styles.contextStep}`}
              >
                <span className={styles.stepLabel}>
                  CONTEXT
                </span>

                <h3>RAG context</h3>

                <label
                  className={
                    styles.switchRow
                  }
                >
                  <input
                    type="checkbox"
                    checked={useRagContext}
                    onChange={(event) =>
                      setUseRagContext(
                        event.target.checked,
                      )
                    }
                  />

                  <span>
                    Use relevant workspace
                    context
                  </span>
                </label>
              </article>

              <article
                className={`${styles.workflowStep} ${styles.thenStep}`}
              >
                <span className={styles.stepLabel}>
                  THEN
                </span>

                <h3>Action</h3>

                <select
                  value={action}
                  onChange={(event) =>
                    setAction(
                      event.target
                        .value as AutomationAction,
                    )
                  }
                >
                  {Object.entries(
                    actionLabels,
                  ).map(
                    ([value, label]) => (
                      <option
                        key={value}
                        value={value}
                      >
                        {label}
                      </option>
                    ),
                  )}
                </select>
              </article>
            </div>

            <div className={styles.builderFooter}>
              <button
                type="button"
                className={
                  styles.secondaryButton
                }
                onClick={() => {
                  resetBuilder();
                  setShowBuilder(false);
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                className={
                  styles.primaryButton
                }
                onClick={() =>
                  void handleCreate()
                }
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : "Save draft"}
              </button>
            </div>
          </section>
        )}

        <section className={styles.listPanel}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>
                YOUR WORKFLOWS
              </span>

              <h2>Automations</h2>
            </div>
          </div>

          {loading ? (
            <div className={styles.emptyState}>
              <h3>
                Loading automations...
              </h3>

              <p>
                MASS is retrieving your
                automation workflows.
              </p>
            </div>
          ) : automations.length === 0 ? (
            <div className={styles.emptyState}>
              <div
                className={styles.emptyIcon}
                aria-hidden="true"
              >
                ⚡
              </div>

              <h3>
                No automations yet
              </h3>

              <p>
                Create your first workflow to
                automate recurring work.
              </p>

              <button
                type="button"
                className={
                  styles.primaryButton
                }
                onClick={() =>
                  setShowBuilder(true)
                }
              >
                Create workflow
              </button>
            </div>
          ) : (
            <div className={styles.automationList}>
              {automations.map(
                (automation) => (
                  <article
                    key={automation.id}
                    className={
                      styles.automationCard
                    }
                  >
                    <div
                      className={
                        styles.automationMain
                      }
                    >
                      <div
                        className={
                          styles.automationIcon
                        }
                        aria-hidden="true"
                      >
                        ⚡
                      </div>

                      <div
                        className={
                          styles.automationContent
                        }
                      >
                        <div
                          className={
                            styles.automationTitleRow
                          }
                        >
                          <h3>
                            {automation.name}
                          </h3>

                          <span
                            className={`${styles.status} ${
                              styles[
                                `status-${automation.status}`
                              ]
                            }`}
                          >
                            {
                              automation.status
                            }
                          </span>
                        </div>

                        {automation.description && (
                          <p>
                            {
                              automation.description
                            }
                          </p>
                        )}

                        <div
                          className={
                            styles.workflowMeta
                          }
                        >
                          <span>
                            WHEN:{" "}
                            {
                              triggerLabels[
                                automation
                                  .trigger
                              ]
                            }
                          </span>

                          <span>
                            THEN:{" "}
                            {automation.actions
                              .map(
                                (item) =>
                                  actionLabels[
                                    item
                                  ],
                              )
                              .join(", ")}
                          </span>

                          {automation.useRagContext && (
                            <span>
                              RAG context
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div
                      className={
                        styles.automationActions
                      }
                    >
                      {automation.status !==
                        "draft" && (
                        <button
                          type="button"
                          className={
                            styles.secondaryButton
                          }
                          disabled={saving}
                          onClick={() =>
                            void toggle(
                              automation.id,
                              automation.status ===
                                "active"
                                ? "paused"
                                : "active",
                            )
                          }
                        >
                          {automation.status ===
                          "active"
                            ? "Pause"
                            : "Enable"}
                        </button>
                      )}

                      <button
                        type="button"
                        className={
                          styles.deleteButton
                        }
                        disabled={saving}
                        onClick={() =>
                          void remove(
                            automation.id,
                          )
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </article>
                ),
              )}
            </div>
          )}
        </section>
      </main>
    </PageContainer>
  );
}