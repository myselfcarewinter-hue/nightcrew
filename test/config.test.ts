import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { isValidConfig, loadConfig, storagePath } from "../src/config.ts";

test("isValidConfig needs a storage path", () => {
  assert.equal(isValidConfig({ storage: { path: "/tmp/t.json" } }), true);
  assert.equal(isValidConfig({ storage: {} }), false);
  assert.equal(isValidConfig(null), false);
});

test("loadConfig reads a config file and keeps defaults for the rest", () => {
  const dir = mkdtempSync(join(tmpdir(), "todo-"));
  const file = join(dir, "config.json");
  writeFileSync(file, JSON.stringify({ storage: { path: join(dir, "tasks.json") }, showDone: true }));
  const config = loadConfig(file);
  assert.equal(config.showDone, true);
  assert.equal(config.dateFormat, "iso");
  assert.equal(config.storage.path, join(dir, "tasks.json"));
});

test("storagePath is undefined when nothing is configured", () => {
  assert.equal(storagePath({ storage: { path: "/tmp/t.json" } }), "/tmp/t.json");
  assert.equal(storagePath({}), undefined);
  assert.equal(storagePath(undefined), undefined);
});
