import assert from "node:assert/strict";
import { test } from "node:test";
import { addTask, countOpen, markDone, removeTask, renameTask, withTag } from "../src/tasks.ts";
import type { Task } from "../src/types.ts";

const now = new Date("2026-12-20T10:00:00Z");
const sample = (): Task[] => [
  { id: 1, title: "Buy milk", done: false, createdAt: now.toISOString(), tags: ["home"] },
  { id: 2, title: "Ship release", done: true, createdAt: now.toISOString() },
  { id: 3, title: "Call mum", done: false, createdAt: now.toISOString(), tags: ["home", "pinned"] }
];

test("addTask gives the next id and trims the title", () => {
  const tasks = addTask(sample(), "  Water plants ", "2026-12-24", now);
  assert.deepEqual(tasks.at(-1), { id: 4, title: "Water plants", done: false, createdAt: now.toISOString(), due: "2026-12-24" });
});

test("addTask rejects an empty title", () => {
  assert.throws(() => addTask(sample(), "   "), /needs a title/);
});

test("markDone marks only that task", () => {
  const tasks = markDone(sample(), 1);
  assert.deepEqual(tasks.map((t) => t.done), [true, true, false]);
});

test("markDone, removeTask and renameTask reject an unknown id with the same message", () => {
  for (const op of [() => markDone(sample(), 99), () => removeTask(sample(), 99), () => renameTask(sample(), 99, "x")]) {
    assert.throws(op, { message: "Task not found" });
  }
});

test("removeTask and renameTask", () => {
  assert.deepEqual(removeTask(sample(), 2).map((t) => t.id), [1, 3]);
  assert.equal(renameTask(sample(), 3, " Call dad ").find((t) => t.id === 3)?.title, "Call dad");
});

test("countOpen counts tasks not done", () => {
  assert.equal(countOpen(sample()), 2);
  assert.equal(countOpen([]), 0);
});

test("withTag filters by tag and ignores untagged tasks", () => {
  assert.deepEqual(withTag(sample(), "home").map((t) => t.id), [1, 3]);
  assert.deepEqual(withTag(sample(), "work"), []);
});
