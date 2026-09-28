"use client";

import { useEffect, useRef } from "react";

import ChatMessage from "./ChatMessage";
import type { AssistantMessage } from "@/types/assistant";

import styles from "./ChatWindow.module.css";

interface ChatWindowProps {
  messages: AssistantMessage[];
  loading?: boolean;
}

export default function ChatWindow({
  messages,
  loading = false,
}: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  return (
    <div
      className={styles.window}
      aria-live="polite"
      aria-label="MASS conversation"
    >
      {messages.length === 0 ? (
        <div className={styles.emptyState}>
          <div
            className={styles.emptyIcon}
            aria-hidden="true"
          >
            ✦
          </div>

          <h3>Start a conversation</h3>

          <p>
            Ask MASS about your emails, calendar, tasks,
            memories, or connected workspace data.
          </p>
        </div>
      ) : (
        <div className={styles.messageList}>
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
            />
          ))}

          {loading && (
            <div className={styles.loadingMessage}>
              <span className={styles.loadingLabel}>
                MASS
              </span>

              <div
                className={styles.typingIndicator}
                aria-label="MASS is thinking"
              >
                <span />
                <span />
                <span />
              </div>

              <p>
                Thinking and retrieving context...
              </p>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}