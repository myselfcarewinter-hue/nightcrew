import { daysUntil, formatDue, parseDue, relativeLabel } from "./dates.ts";
import type { Config, Task } from "./types.ts";

export function formatTask(task: Task, config: Config, now: Date): string {
  const box = task.done ? "[x]" : "[ ]";
  let due = "";
  if (task.due) {
    const date = parseDue(task.due);
    due = ` (due ${formatDue(date, config.dateFormat)}, ${relativeLabel(daysUntil(date, now))})`;
  }
  const tags = task.tags && task.tags.length > 0 ? ` #${task.tags.join(" #")}` : "";
  return `${String(task.id).padStart(3)} ${box} ${task.title}${due}${tags}`;
}

export function renderList(tasks: Task[], config: Config, now: Date): string {
  const lines: string[] = [];
  for (const task of tasks) {
    if (!config.showDone && task.done) continue;
    if (task.due) {
      const days = daysUntil(parseDue(task.due), now);
      if (days < 0) {
        if (task.done) {
          lines.push(formatTask(task, config, now));
        } else {
          lines.push(`!${formatTask(task, config, now).slice(1)}`);
        }
      } else if (days === 0) {
        lines.push(`*${formatTask(task, config, now).slice(1)}`);
      } else {
        lines.push(formatTask(task, config, now));
      }
    } else {
      if (task.tags && task.tags.includes("pinned")) {
        lines.unshift(formatTask(task, config, now));
      } else {
        lines.push(formatTask(task, config, now));
      }
    }
  }
  return lines.length > 0 ? lines.join("\n") : "Nothing to do.";
}
