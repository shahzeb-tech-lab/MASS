"use client";

import { useState } from "react";

import type {
  CreateTaskInput,
  TaskPriority,
} from "@/types/task";

import styles from "./Tasks.module.css";

interface TaskFormProps {
  creating: boolean;
  onCreate: (
    input: CreateTaskInput,
  ) => Promise<unknown>;
}

export default function TaskForm({
  creating,
  onCreate,
}: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");
  const [priority, setPriority] =
    useState<TaskPriority>("medium");
  const [dueDate, setDueDate] =
    useState("");

  const submit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const cleanTitle = title.trim();

    if (!cleanTitle || creating) {
      return;
    }

    const result = await onCreate({
      title: cleanTitle,
      description:
        description.trim() || undefined,
      priority,
      dueDate: dueDate || null,
    });

    if (result) {
      setTitle("");
      setDescription("");
      setPriority("medium");
      setDueDate("");
    }
  };

  return (
    <form
      className={styles.taskForm}
      onSubmit={submit}
    >
      <label htmlFor="task-title">
        What needs to happen?
      </label>

      <input
        id="task-title"
        name="title"
        type="text"
        value={title}
        onChange={(event) =>
          setTitle(event.target.value)
        }
        placeholder="e.g. Send the proposal follow-up"
        autoComplete="off"
        disabled={creating}
      />

      <label htmlFor="task-description">
        Description
      </label>

      <textarea
        id="task-description"
        name="description"
        value={description}
        onChange={(event) =>
          setDescription(event.target.value)
        }
        placeholder="Optional task details"
        rows={4}
        disabled={creating}
      />

      <div className={styles.formGrid}>
        <label htmlFor="task-priority">
          Priority

          <select
            id="task-priority"
            name="priority"
            value={priority}
            onChange={(event) =>
              setPriority(
                event.target.value as TaskPriority,
              )
            }
            disabled={creating}
          >
            <option value="low">
              Low
            </option>

            <option value="medium">
              Medium
            </option>

            <option value="high">
              High
            </option>

            <option value="urgent">
              Urgent
            </option>
          </select>
        </label>

        <label htmlFor="task-due-date">
          Due date

          <input
            id="task-due-date"
            name="dueDate"
            type="date"
            value={dueDate}
            onChange={(event) =>
              setDueDate(event.target.value)
            }
            disabled={creating}
          />
        </label>
      </div>

      <button
        type="submit"
        className={styles.primaryButton}
        disabled={
          creating || !title.trim()
        }
      >
        {creating
          ? "Creating..."
          : "Create task"}
      </button>

      <p className={styles.muted}>
        Tasks can be created manually or later generated
        through MASS AI and automation workflows.
      </p>
    </form>
  );
}