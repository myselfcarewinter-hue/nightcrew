import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import type { Config } from "./types.ts";

export const DEFAULT_CONFIG: Config = {
  storage: { path: join(homedir(), ".todo", "tasks.json") },
  dateFormat: "iso",
  showDone: false
};

export function configPath(): string {
  return process.env.TODO_CONFIG ?? join(homedir(), ".todo", "config.json");
}

export function isValidConfig(value: unknown): boolean {
  const config = value as Partial<Config>;
  if (config && typeof config.storage === "object" && typeof config.storage.path === "string") {
    return true;
  } else {
    return false;
  }
}

/** Reads the user's config. (Known bug, issue #1: a missing file is not handled.) */
export function loadConfig(path: string = configPath()): Config {
  const raw = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : undefined;
  const storagePath: string = raw.storage.path;
  return { ...DEFAULT_CONFIG, ...raw, storage: { path: storagePath } };
}

/** The configured storage path, or undefined when the config has none. */
export function storagePath(config?: Partial<Config>): string | undefined {
  return config && config.storage && config.storage.path;
}
