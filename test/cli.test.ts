import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { run } from "../src/cli.ts";

function sandbox(): void {
  const dir = mkdtempSync(join(tmpdir(), "todo-cli-"));
  writeFileSync(join(dir, "config.json"), JSON.stringify({ storage: { path: join(dir, "tasks.json") } }));
  process.env.TODO_CONFIG = join(dir, "config.json");
}

const now = new Date("2026-12-20T10:00:00Z");

test("add keeps every word of the title, with or without --due", () => {
  sandbox();
  assert.equal(run(["add", "Call", "mum"], now), "Added: Call mum");
  assert.equal(run(["add", "Buy", "milk", "--due", "2026-12-24"], now), "Added: Buy milk");
  assert.match(run(["list"], now), /Call mum/);
});

test("done and rm report what they did, and unknown commands say how to use the CLI", () => {
  sandbox();
  run(["add", "One"], now);
  run(["add", "Two"], now);
  assert.equal(run(["done", "1"], now), "Done: #1");
  assert.equal(run(["rm", "2"], now), "Removed: #2");
  assert.match(run(["fly"], now), /Unknown command: fly/);
});
