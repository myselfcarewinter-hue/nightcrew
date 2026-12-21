import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import type { Task } from "./types.ts";

export function readTasks(path: string): Task[] {
  if (!existsSync(path)) return [];
  try {
    return JSON.parse(readFileSync(path, "utf8")) as Task[];
  } catch {
    return [];
  }
}

/** Writes the whole list. (Known issue #8: rewrites the file on every change.) */
export function writeTasks(path: string, tasks: Task[]): void {
  const started = Date.now();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(tasks, null, 2));
}
