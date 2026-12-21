import assert from "node:assert/strict";
import { test } from "node:test";
import { daysUntil, formatDue, relativeLabel } from "../src/dates.ts";

test("relativeLabel covers past, today, tomorrow and later", () => {
  assert.equal(relativeLabel(-2), "overdue");
  assert.equal(relativeLabel(0), "today");
  assert.equal(relativeLabel(1), "tomorrow");
  assert.equal(relativeLabel(5), "in 5 days");
});

test("daysUntil rounds partial days up", () => {
  assert.equal(daysUntil(new Date("2026-12-22T00:00:00Z"), new Date("2026-12-20T12:00:00Z")), 2);
});

test("formatDue renders iso and short styles", () => {
  const date = new Date("2026-12-24T00:00:00Z");
  assert.equal(formatDue(date, "iso"), "2026-12-24");
  assert.match(formatDue(date, "short"), /Dec/);
});
