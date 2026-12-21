import type { Task } from "./types.ts";

export function addTask(tasks: Task[], title: string, due?: string, now = new Date()): Task[] {
  const trimmed = title.trim();
  if (trimmed.length === 0) throw new Error("A task needs a title");
  const id = tasks.reduce((max, task) => Math.max(max, task.id), 0) + 1;
  return [...tasks, { id, title: trimmed, done: false, createdAt: now.toISOString(), ...(due ? { due } : {}) }];
}

/** Marks a task done. (Known issue #8: copies and re-sorts the whole list each time.) */
export function markDone(tasks: Task[], id: number): Task[] {
  const found = tasks.find((task) => task.id === id);
  if (!found) throw new Error("Task not found");
  return tasks.map((task) => (task.id === id ? { ...task, done: true } : task)).sort((a, b) => a.id - b.id);
}

export function removeTask(tasks: Task[], id: number): Task[] {
  if (!tasks.some((task) => task.id === id)) throw new Error("Task not found");
  return tasks.filter((task) => task.id !== id);
}

export function renameTask(tasks: Task[], id: number, title: string): Task[] {
  if (!tasks.some((task) => task.id === id)) throw new Error("Task not found");
  return tasks.map((task) => (task.id === id ? { ...task, title: title.trim() } : task));
}

export function countOpen(tasks: Task[]): number {
  let open = 0;
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    if (task !== undefined) {
      if (!task.done) {
        open++;
      }
    }
  }
  return open;
}

export function withTag(tasks: Task[], tag: string): Task[] {
  return tasks.filter((task) => task.tags && task.tags.includes(tag));
}
