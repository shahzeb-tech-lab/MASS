"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import PageContainer from "@/components/layout/PageContainer";
import InboxHeader from "@/components/inbox/InboxHeader";
import InboxStats from "@/components/inbox/InboxStats";
import EmailList from "@/components/inbox/EmailList";
import EmailDetail from "@/components/inbox/EmailDetail";

import {
  createReplyDraft,
  getInbox,
} from "@/services/inbox";

import type {
  InboxEmail,
  InboxStats as InboxStatsData,
} from "@/types/inbox";

import styles from "@/components/inbox/Inbox.module.css";

export default function InboxPage() {
  const [emails, setEmails] = useState<InboxEmail[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(
    null,
  );

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [drafting, setDrafting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadInbox = useCallback(async (isRefresh = false) => {
    try {
      setError(null);

      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const response = await getInbox(20);

      const nextEmails = Array.isArray(response.emails)
        ? response.emails
        : [];

      setEmails(nextEmails);

      setSelectedId((current) => {
        if (
          current &&
          nextEmails.some((email) => email.id === current)
        ) {
          return current;
        }

        return nextEmails[0]?.id ?? null;
      });
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to load inbox.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadInbox();
  }, [loadInbox]);

  const selectedEmail = useMemo(
    () =>
      emails.find((email) => email.id === selectedId) ??
      null,
    [emails, selectedId],
  );

  const filteredEmails = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return emails;
    }

    return emails.filter((email) =>
      [
        email.sender,
        email.senderEmail,
        email.subject,
        email.preview,
        email.category,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query),
        ),
    );
  }, [emails, search]);

  const stats: InboxStatsData = useMemo(
    () => ({
      total: emails.length,
      unread: emails.filter((email) => email.unread).length,
      priority: emails.filter(
        (email) =>
          email.priority === "high" ||
          email.priority === "medium",
      ).length,
      actionRequired: emails.filter(
        (email) => email.requiresApproval,
      ).length,
    }),
    [emails],
  );

  async function handleDraftReply() {
    if (!selectedEmail || drafting) {
      return;
    }

    try {
      setError(null);
      setDrafting(true);

      const reply = await createReplyDraft(selectedEmail.id);

      setEmails((current) =>
        current.map((email) =>
          email.id === selectedEmail.id
            ? {
                ...email,
                requiresApproval: reply.requiresApproval,
                draftReply: reply.draft,
              }
            : email,
        ),
      );
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to create reply draft.",
      );
    } finally {
      setDrafting(false);
    }
  }

  return (
    <PageContainer>
      <main className={styles.inboxPage}>
        <InboxHeader
          search={search}
          onSearchChange={setSearch}
          onRefresh={() => void loadInbox(true)}
          refreshing={refreshing}
        />

        <InboxStats
          stats={stats}
          loading={loading}
        />

        {error && (
          <div className={styles.errorState} role="alert">
            <strong>Inbox unavailable</strong>
            <span>{error}</span>
          </div>
        )}

        <section className={styles.workspace}>
          <div className={styles.emailPanel}>
            <div className={styles.emailListHeader}>
              <h2>Messages</h2>

              <span>
                {loading
                  ? "Loading..."
                  : `${filteredEmails.length} messages`}
              </span>
            </div>

            <EmailList
              emails={filteredEmails}
              selectedId={selectedId}
              loading={loading}
              onSelect={(email) =>
                setSelectedId(email.id)
              }
            />
          </div>

          <div className={styles.detailPanel}>
            <EmailDetail
              email={selectedEmail}
              drafting={drafting}
              onDraftReply={() => void handleDraftReply()}
            />
          </div>
        </section>
      </main>
    </PageContainer>
  );
}
