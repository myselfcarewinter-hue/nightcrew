import assert from "node:assert/strict";
import { test } from "node:test";
import { DEFAULT_CONFIG } from "../src/config.ts";
import { formatTask, renderList } from "../src/format.ts";
import type { Task } from "../src/types.ts";

const now = new Date("2026-12-20T10:00:00Z");
const task = (over: Partial<Task>): Task => ({ id: 1, title: "Task", done: false, createdAt: now.toISOString(), ...over });

test("formatTask shows the box, title, due date and tags", () => {
  const line = formatTask(task({ due: "2026-12-21", tags: ["home"] }), DEFAULT_CONFIG, now);
  assert.equal(line, "  1 [ ] Task (due 2026-12-21, tomorrow) #home");
});

test("formatTask without tags or due date", () => {
  assert.equal(formatTask(task({ tags: [] }), DEFAULT_CONFIG, now), "  1 [ ] Task");
});

test("renderList marks overdue and due-today tasks, pins pinned ones, hides done ones", () => {
  const out = renderList(
    [
      task({ id: 1, title: "Late", due: "2026-12-18" }),
      task({ id: 2, title: "Today", due: "2026-12-20" }),
      task({ id: 3, title: "Pinned", tags: ["pinned"] }),
      task({ id: 4, title: "Finished", done: true })
    ],
    DEFAULT_CONFIG,
    now
  ).split("\n");
  assert.equal(out.length, 3);
  assert.match(out[0] ?? "", /Pinned/);
  assert.match(out.find((l) => l.includes("Late")) ?? "", /^!/);
  assert.match(out.find((l) => l.includes("Today")) ?? "", /^\*/);
});

test("renderList says so when there is nothing to do", () => {
  assert.equal(renderList([], DEFAULT_CONFIG, now), "Nothing to do.");
});
