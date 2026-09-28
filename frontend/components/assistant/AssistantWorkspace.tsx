/*"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import styles from "./AssistantWorkspace.module.css";

interface AssistantWorkspaceProps {
  open: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "What's on my calendar today?",
  "Summarize my important emails",
  "Show my pending tasks",
  "Search my saved knowledge",
];

export default function AssistantWorkspace({
  open,
  onClose,
}: AssistantWorkspaceProps) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    setTimeout(() => {
      textareaRef.current?.focus();
    }, 100);

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = message.trim();

    if (!trimmed) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    };

    setMessages((current) => [...current, userMessage]);
    setMessage("");
  };

  const useSuggestion = (suggestion: string) => {
    setMessage(suggestion);
    textareaRef.current?.focus();
  };

  if (!open) {
    return null;
  }

  return (
    <div className={styles.overlay}>
      <button
        type="button"
        className={styles.backdrop}
        onClick={onClose}
        aria-label="Close MASS Assistant"
      />

      <section
        className={styles.workspace}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mass-assistant-title"
      >
        <header className={styles.header}>
          <div className={styles.identity}>
            <div className={styles.aiMark}>
              <span className={styles.aiCore} />
            </div>

            <div>
              <div className={styles.titleRow}>
                <h1 id="mass-assistant-title">MASS</h1>
                <span className={styles.liveBadge}>
                  <span />
                  READY
                </span>
              </div>

              <p>Multi-Agent Smart System</p>
            </div>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close MASS Assistant"
          >
            <span />
            <span />
          </button>
        </header>

        <div className={styles.content}>
          <div className={styles.chat}>
            {messages.length === 0 ? (
              <div className={styles.welcome}>
                <div className={styles.welcomeCore}>
                  <span />
                </div>

                <span className={styles.eyebrow}>
                  INTELLIGENT WORKSPACE
                </span>

                <h2>
                  How can I help
                  <br />
                  <span>you today?</span>
                </h2>

                <p>
                  Ask MASS about your workspace, retrieve relevant
                  context, or turn your intent into an action.
                </p>

                <div className={styles.suggestions}>
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => useSuggestion(suggestion)}
                    >
                      <span>✦</span>
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className={styles.messages}>
                {messages.map((item) => (
                  <article
                    key={item.id}
                    className={`${styles.message} ${
                      item.role === "user"
                        ? styles.userMessage
                        : styles.assistantMessage
                    }`}
                  >
                    <span className={styles.messageRole}>
                      {item.role === "user" ? "YOU" : "MASS"}
                    </span>

                    <p>{item.content}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          <aside className={styles.context}>
            <div className={styles.contextHeader}>
              <div>
                <span className={styles.eyebrow}>CONTEXT</span>
                <h2>Workspace intelligence</h2>
              </div>

              <span className={styles.contextIcon}>◈</span>
            </div>

            <div className={styles.contextLine}>
              <span />
              <div>
                <strong>RAG & Memory</strong>
                <p>Relevant context will appear here.</p>
              </div>
            </div>

            <div className={styles.contextLine}>
              <span />
              <div>
                <strong>Current workspace</strong>
                <p>Context-aware assistance.</p>
              </div>
            </div>

            <div className={styles.contextNote}>
              MASS can use relevant workspace context through
              RAG when the backend retrieval service is available.
            </div>
          </aside>
        </div>

        <form
          className={styles.composer}
          onSubmit={handleSubmit}
        >
          <div className={styles.composerBox}>
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask MASS anything..."
              rows={1}
              aria-label="Ask MASS"
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />

            <button
              type="submit"
              className={styles.sendButton}
              disabled={!message.trim()}
              aria-label="Send message"
            >
              <span>↑</span>
            </button>
          </div>

          <div className={styles.composerMeta}>
            <span>RAG CONTEXT</span>
            <span>•</span>
            <span>AI ASSISTANCE</span>
            <span>•</span>
            <span>ESC TO CLOSE</span>
          </div>
        </form>
      </section>
    </div>
  );
} */