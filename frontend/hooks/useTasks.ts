"use client";

import { useCallback, useEffect, useState } from "react";

import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from "@/services/tasks";

import type {
  CreateTaskInput,
  Task,
  TasksResponse,
  UpdateTaskInput,
} from "@/types/task";

interface UseTasksReturn {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  creating: boolean;
  updatingId: string | null;
  deletingId: string | null;

  refresh: () => Promise<void>;
  create: (input: CreateTaskInput) => Promise<Task | null>;
  update: (id: string, input: UpdateTaskInput) => Promise<Task | null>;
  toggleTask: (task: Task) => Promise<Task | null>;
  remove: (id: string) => Promise<boolean>;
}

export function useTasks(): UseTasksReturn {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [creating, setCreating] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response: TasksResponse = await getTasks({
        limit: 100,
      });

      setTasks(Array.isArray(response.tasks) ? response.tasks : []);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to load tasks.";

      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = useCallback(
    async (input: CreateTaskInput): Promise<Task | null> => {
      try {
        setCreating(true);
        setError(null);

        const task = await createTask(input);

        setTasks((current) => [task, ...current]);

        return task;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to create task.";

        setError(message);

        return null;
      } finally {
        setCreating(false);
      }
    },
    [],
  );

  const update = useCallback(
    async (
      id: string,
      input: UpdateTaskInput,
    ): Promise<Task | null> => {
      try {
        setUpdatingId(id);
        setError(null);

        const updatedTask = await updateTask(id, input);

        setTasks((current) =>
          current.map((task) =>
            task.id === id ? updatedTask : task,
          ),
        );

        return updatedTask;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to update task.";

        setError(message);

        return null;
      } finally {
        setUpdatingId(null);
      }
    },
    [],
  );

  const toggleTask = useCallback(
    async (task: Task): Promise<Task | null> => {
      const nextStatus =
        task.status === "completed"
          ? "pending"
          : "completed";

      return update(task.id, {
        status: nextStatus,
      });
    },
    [update],
  );

  const remove = useCallback(
    async (id: string): Promise<boolean> => {
      try {
        setDeletingId(id);
        setError(null);

        await deleteTask(id);

        setTasks((current) =>
          current.filter((task) => task.id !== id),
        );

        return true;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Unable to delete task.";

        setError(message);

        return false;
      } finally {
        setDeletingId(null);
      }
    },
    [],
  );

  return {
    tasks,
    loading,
    error,
    creating,
    updatingId,
    deletingId,
    refresh,
    create,
    update,
    toggleTask,
    remove,
  };
}