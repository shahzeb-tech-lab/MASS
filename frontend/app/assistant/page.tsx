"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

import { useAssistant } from "@/hooks/useAssistant";
import { retrieveContext } from "@/services/rag";

import type { RetrievedContext } from "@/types/rag";

import ChatInput from "@/components/assistant/ChatInput";
import ChatWindow from "@/components/assistant/ChatWindow";

import styles from "@/components/assistant/Assistant.module.css";

const STARTER_QUESTIONS = [
  {
    title: "Focus for today",
    description: "What should I focus on today?",
    prompt: "What should I focus on today?",
    icon: "◈",
  },
  {
    title: "Summarize emails",
    description: "Summarize my latest emails.",
    prompt: "Summarize my latest emails.",
    icon: "✉",
  },
  {
    title: "Today's meetings",
    description: "What meetings do I have today?",
    prompt: "What meetings do I have today?",
    icon: "◷",
  },
  {
    title: "Pending tasks",
    description: "Show me my pending tasks.",
    prompt: "Show me my pending tasks.",
    icon: "✓",
  },
  {
    title: "Prepare for meetings",
    description: "Help me prepare for my upcoming meetings.",
    prompt: "Help me prepare for my upcoming meetings.",
    icon: "◇",
  },
  {
    title: "Search my knowledge",
    description: "Find information from my saved knowledge.",
    prompt: "Find information from my saved knowledge.",
    icon: "⌕",
  },
  {
    title: "Organize my work",
    description: "Help me organize my tasks for today.",
    prompt: "Help me organize my tasks for today.",
    icon: "≡",
  },
  {
    title: "Create automation",
    description:
      "Help me create an automation for a recurring task.",
    prompt:
      "Help me create an automation for a recurring task.",
    icon: "⚙",
  },
];

export default function AssistantPage() {
  const {
    messages,
    loading,
    error,
    sendMessage,
    clearError,
  } = useAssistant();

  const [contexts, setContexts] = useState<
    RetrievedContext[]
  >([]);

  const [contextLoading, setContextLoading] =
    useState(false);

  const bottomRef =
    useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  const retrieveWorkspaceContext = async (
    query: string,
  ) => {
    setContextLoading(true);

    try {
      const result = await retrieveContext({
        query,
        topK: 6,
      });

      setContexts(result.contexts ?? []);
    } catch {
      setContexts([]);
    } finally {
      setContextLoading(false);
    }
  };

  const handleSend = async (message: string) => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage || loading) {
      return;
    }

    void retrieveWorkspaceContext(trimmedMessage);

    await sendMessage(trimmedMessage);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const message = String(
      formData.get("message") ?? "",
    ).trim();

    if (!message) {
      return;
    }

    await handleSend(message);

    event.currentTarget.reset();
  };

  const handleStarterQuestion = async (
    prompt: string,
  ) => {
    await handleSend(prompt);
  };

  const showWelcome =
    messages.length === 0 && !loading;

  return (
    <main className={styles.page}>
      <div
        className={styles.backgroundGlow}
        aria-hidden="true"
      />

      <section
        className={styles.assistantShell}
        aria-label="MASS AI Assistant"
      >
        {/* HEADER */}

        <header className={styles.assistantHeader}>
          <div className={styles.brandBlock}>
            <div
              className={styles.brandOrb}
              aria-hidden="true"
            >
              <span />
            </div>

            <div>
              <span className={styles.eyebrow}>
                MASS AI ASSISTANT
              </span>

              <h1 className={styles.headerTitle}>
                Your intelligent workspace
              </h1>
            </div>
          </div>

          <div className={styles.status}>
            <span
              className={styles.statusDot}
              aria-hidden="true"
            />

            <span>
              {loading
                ? "Working..."
                : "Assistant Ready"}
            </span>
          </div>
        </header>

        {/* WORKSPACE */}

        <div className={styles.workspace}>
          {/* CHAT */}

          <section className={styles.chatPanel}>
            {showWelcome ? (
              <div className={styles.welcome}>
                <div
                  className={styles.heroOrb}
                  aria-hidden="true"
                >
                  <div
                    className={styles.heroOrbRing}
                  />

                  <div
                    className={styles.heroOrbCore}
                  >
                    <span />
                  </div>
                </div>

                <span
                  className={styles.welcomeEyebrow}
                >
                  ONE SYSTEM. EVERY TASK. SMARTER.
                </span>

                <h2
                  className={styles.welcomeTitle}
                >
                  How can MASS help you today?
                </h2>

                <p className={styles.welcomeText}>
                  Ask MASS to understand your
                  workspace, find information,
                  organize your work, and assist
                  with email, calendar, tasks,
                  automations, and saved knowledge.
                </p>

                <div
                  className={styles.questionHeader}
                >
                  <span>
                    START WITH A QUESTION
                  </span>

                  <span>
                    {STARTER_QUESTIONS.length}{" "}
                    suggestions
                  </span>
                </div>

                <div
                  className={styles.questionGrid}
                >
                  {STARTER_QUESTIONS.map(
                    (question) => (
                      <button
                        key={question.title}
                        type="button"
                        className={
                          styles.questionCard
                        }
                        onClick={() =>
                          void handleStarterQuestion(
                            question.prompt,
                          )
                        }
                        disabled={loading}
                      >
                        <span
                          className={
                            styles.questionIcon
                          }
                          aria-hidden="true"
                        >
                          {question.icon}
                        </span>

                        <span
                          className={
                            styles.questionContent
                          }
                        >
                          <strong>
                            {question.title}
                          </strong>

                          <span>
                            {question.description}
                          </span>
                        </span>

                        <span
                          className={
                            styles.questionArrow
                          }
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </button>
                    ),
                  )}
                </div>
              </div>
            ) : (
              <div className={styles.conversation}>
                <div
                  className={
                    styles.conversationTop
                  }
                >
                  <div>
                    <span
                      className={styles.eyebrow}
                    >
                      CONVERSATION
                    </span>

                    <h2>
                      Working with MASS
                    </h2>
                  </div>

                  <span
                    className={
                      styles.conversationCount
                    }
                  >
                    {messages.length} messages
                  </span>
                </div>

                <div
                  className={styles.messageList}
                  aria-live="polite"
                >
                  <ChatWindow
                    messages={messages}
                    loading={loading}
                  />

                  <div ref={bottomRef} />
                </div>
              </div>
            )}

            {/* COMPOSER */}

            <form
              className={styles.composer}
              onSubmit={handleSubmit}
            >
              <ChatInput
                onSend={handleSend}
                disabled={loading}
              />
            </form>
          </section>

          {/* RAG & MEMORY */}

          <aside
            className={styles.contextPanel}
            aria-label="Retrieved workspace context"
          >
            <div
              className={styles.contextHeader}
            >
              <div>
                <span
                  className={styles.eyebrow}
                >
                  RAG & MEMORY
                </span>

                <h2>
                  Workspace context
                </h2>
              </div>

              <span
                className={
                  styles.contextStatus
                }
              >
                {contextLoading
                  ? "Retrieving"
                  : contexts.length > 0
                    ? `${contexts.length} found`
                    : "Ready"}
              </span>
            </div>

            {contexts.length === 0 ? (
              <div
                className={styles.contextEmpty}
              >
                <div
                  className={
                    styles.contextEmptyIcon
                  }
                  aria-hidden="true"
                >
                  ◌
                </div>

                <h3>
                  Context will appear here
                </h3>

                <p>
                  When MASS retrieves relevant
                  information from your
                  workspace, it will appear here.
                </p>
              </div>
            ) : (
              <div
                className={styles.contextList}
              >
                {contexts.map((context) => (
                  <article
                    key={context.id}
                    className={
                      styles.contextCard
                    }
                  >
                    <div
                      className={
                        styles.contextCardTop
                      }
                    >
                      <span>
                        {context.source.type}
                      </span>

                      <span>
                        {Math.round(
                          context.relevanceScore *
                            100,
                        )}
                        %
                      </span>
                    </div>

                    <h3>
                      {context.source.title}
                    </h3>

                    <p>
                      {context.content}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </aside>
        </div>

        {/* ERROR */}

        {error && (
          <div
            className={styles.error}
            role="alert"
          >
            <span aria-hidden="true">!</span>

            <div>
              <strong>
                MASS could not complete that
                request.
              </strong>

              <p>{error}</p>
            </div>

            <button
              type="button"
              onClick={clearError}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}
      </section>
    </main>
  );
}