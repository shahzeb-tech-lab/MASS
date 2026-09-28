"use client";

import { useMemo, useState } from "react";

import PageContainer from "@/components/layout/PageContainer";

import CalendarView from "@/components/calendar/CalendarView";
import MeetingCard from "@/components/calendar/MeetingCard";

import { useCalendar } from "@/hooks/useCalendar";

import styles from "@/components/calendar/Calendar.module.css";

function getToday() {
  const date = new Date();

  return date.toISOString().split("T")[0];
}

function getTomorrow() {
  const date = new Date();

  date.setDate(date.getDate() + 1);

  return date.toISOString().split("T")[0];
}

export default function CalendarPage() {
  const {
    events,
    summary,
    timezone,
    slots,

    loading,
    slotsLoading,

    error,
    slotsError,

    refresh,
    findSlots,
  } = useCalendar();

  const [duration, setDuration] =
    useState("30");

  const [includeRagContext, setIncludeRagContext] =
    useState(true);

  const today = useMemo(
    () => getToday(),
    [],
  );

  const tomorrow = useMemo(
    () => getTomorrow(),
    [],
  );

  const handleFindSlots = async () => {
    await findSlots({
      startDate: today,
      endDate: tomorrow,
      durationMinutes: Number(duration),
      workingHoursOnly: true,
      includeRagContext,
    });
  };

  return (
    <PageContainer>
      <main className={styles.page}>
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>
              CALENDAR AGENT
            </span>

            <h1 className={styles.title}>
              Plan a calmer day.
            </h1>

            <p className={styles.description}>
              MASS retrieves your calendar context
              and helps identify available time
              while considering scheduling
              preferences.
            </p>
          </div>

          <div className={styles.headerActions}>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() =>
                void refresh()
              }
              disabled={loading}
            >
              {loading
                ? "Refreshing..."
                : "Refresh"}
            </button>

            <button
              type="button"
              className={styles.primaryButton}
              onClick={() =>
                void handleFindSlots()
              }
              disabled={slotsLoading}
            >
              {slotsLoading
                ? "Finding..."
                : "Find free slot"}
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

        <section className={styles.grid}>
          <article className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <span className={styles.eyebrow}>
                  TODAY
                </span>

                <h2>
                  Schedule overview
                </h2>

                <p
                  className={
                    styles.panelDescription
                  }
                >
                  Your connected calendar
                  events.
                </p>
              </div>

              <span className={styles.count}>
                {loading
                  ? "—"
                  : summary?.totalEvents ?? 0}{" "}
                EVENTS
              </span>
            </div>

            <CalendarView
              events={events}
              timezone={timezone}
              loading={loading}
            />
          </article>

          <aside className={styles.panel}>
            <div className={styles.panelHeader}>
              <div>
                <span className={styles.eyebrow}>
                  SUGGESTED SLOTS
                </span>

                <h2>
                  Find available time
                </h2>

                <p
                  className={
                    styles.panelDescription
                  }
                >
                  MASS can search for free
                  calendar time.
                </p>
              </div>
            </div>

            <div className={styles.finder}>
              <div
                className={
                  styles.finderFields
                }
              >
                <label
                  className={styles.field}
                >
                  <span>
                    Duration
                  </span>

                  <select
                    value={duration}
                    onChange={(event) =>
                      setDuration(
                        event.target.value,
                      )
                    }
                  >
                    <option value="15">
                      15 minutes
                    </option>

                    <option value="30">
                      30 minutes
                    </option>

                    <option value="45">
                      45 minutes
                    </option>

                    <option value="60">
                      60 minutes
                    </option>

                    <option value="90">
                      90 minutes
                    </option>
                  </select>
                </label>

                <div className={styles.field}>
                  <span>
                    Search window
                  </span>

                  <div
                    className={
                      styles.finderInfo
                    }
                  >
                    Today → Tomorrow
                  </div>
                </div>
              </div>

              <label
                className={
                  styles.ragToggle
                }
              >
                <input
                  type="checkbox"
                  checked={includeRagContext}
                  onChange={(event) =>
                    setIncludeRagContext(
                      event.target.checked,
                    )
                  }
                />

                <span>
                  Include relevant RAG
                  context
                </span>
              </label>

              {slotsError && (
                <p
                  className={
                    styles.findError
                  }
                >
                  {slotsError}
                </p>
              )}

              <button
                type="button"
                className={`${styles.primaryButton} ${styles.findButton}`}
                onClick={() =>
                  void handleFindSlots()
                }
                disabled={slotsLoading}
              >
                {slotsLoading
                  ? "Searching calendar..."
                  : "Find available slots"}
              </button>
            </div>

            {slotsLoading ? (
              <div
                className={
                  styles.emptyState
                }
              >
                <div
                  className={
                    styles.loadingMark
                  }
                >
                  ◷
                </div>

                <h3>
                  Checking availability...
                </h3>

                <p>
                  MASS is checking calendar
                  conflicts and available
                  time.
                </p>
              </div>
            ) : slots.length === 0 ? (
              <div
                className={
                  styles.emptyState
                }
              >
                <div
                  className={
                    styles.emptyIcon
                  }
                >
                  ◷
                </div>

                <h3>
                  No suggested slots yet
                </h3>

                <p>
                  Run the slot finder to
                  retrieve available
                  times.
                </p>
              </div>
            ) : (
              <div
                className={
                  styles.slotList
                }
              >
                {slots.map((slot) => (
                  <MeetingCard
                    key={`${slot.startAt}-${slot.endAt}`}
                    slot={slot}
                  />
                ))}
              </div>
            )}
          </aside>
        </section>
      </main>
    </PageContainer>
  );
}