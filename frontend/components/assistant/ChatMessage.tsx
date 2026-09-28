"use client";

import type { AssistantMessage } from "@/types/assistant";
import styles from "./ChatMessage.module.css";

interface ChatMessageProps {
  message: AssistantMessage;
}

export default function ChatMessage({
  message,
}: ChatMessageProps) {
  const isUser = message.role === "user";

  const formattedTime = new Date(
    message.createdAt,
  ).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article
      className={`${styles.message} ${
        isUser
          ? styles.userMessage
          : styles.assistantMessage
      }`}
    >
      <div className={styles.messageHeader}>
        <span className={styles.role}>
          {isUser ? "You" : "MASS"}
        </span>

        <time
          className={styles.time}
          dateTime={message.createdAt}
        >
          {formattedTime}
        </time>
      </div>

      <div className={styles.content}>
        {message.content}
      </div>
    </article>
  );
}