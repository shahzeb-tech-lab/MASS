"use client";

import {
  KeyboardEvent,
  useState,
} from "react";

import styles from "./Assistant.module.css";

interface ChatInputProps {
  onSend: (message: string) => void | Promise<void>;
  disabled?: boolean;
}

export default function ChatInput({
  onSend,
  disabled = false,
}: ChatInputProps) {
  const [value, setValue] = useState("");

  const submitMessage = async () => {
    const trimmedMessage = value.trim();

    if (!trimmedMessage || disabled) {
      return;
    }

    setValue("");

    await onSend(trimmedMessage);
  };

  const handleKeyDown = async (
    event: KeyboardEvent<HTMLTextAreaElement>,
  ) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();

      await submitMessage();
    }
  };

  return (
    <>
      <textarea
        value={value}
        onChange={(event) =>
          setValue(event.target.value)
        }
        onKeyDown={handleKeyDown}
        placeholder="Ask MASS anything about your workspace..."
        rows={3}
        disabled={disabled}
        aria-label="Message MASS"
        autoComplete="off"
      />

      <div className={styles.composerFooter}>
        <span className={styles.composerHint}>
          Enter to send · Shift + Enter for a new line
        </span>

        <button
          type="button"
          className={styles.sendButton}
          onClick={() => void submitMessage()}
          disabled={
            disabled ||
            value.trim().length === 0
          }
          aria-label="Send message"
        >
          {disabled ? "Working..." : "Send"}
        </button>
      </div>
    </>
  );
}