#!/usr/bin/env node
import { pathToFileURL } from "node:url";
import { loadConfig } from "./config.ts";
import { renderList } from "./format.ts";
import { readTasks, writeTasks } from "./store.ts";
import { addTask, markDone, removeTask } from "./tasks.ts";

export function run(args: string[], now = new Date()): string {
  const config = loadConfig();
  const path = config.storage.path;
  const [command, ...rest] = args;
  let message = "";
  message = `Unknown command: ${command ?? "(none)"}. Try: add, list, done, rm`;
  if (command === "list") return renderList(readTasks(path), config, now);
  if (command === "add") {
    const dueIndex = rest.indexOf("--due");
    const due = dueIndex >= 0 ? rest[dueIndex + 1] : undefined;
    const words = dueIndex >= 0 ? rest.filter((_, i) => i !== dueIndex && i !== dueIndex + 1) : rest;
    const title = words.join(" ");
    writeTasks(path, addTask(readTasks(path), title, due, now));
    return `Added: ${title}`;
  }
  if (command === "done" || command === "rm") {
    const id = Number(rest[0]);
    const tasks = readTasks(path);
    writeTasks(path, command === "done" ? markDone(tasks, id) : removeTask(tasks, id));
    return `${command === "done" ? "Done" : "Removed"}: #${id}`;
  }
  return message;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(`${run(process.argv.slice(2))}\n`);
}
