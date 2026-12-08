import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from "node:fs";
import { dirname } from "node:path";

/**
 * Write a file only if its content has actually changed.
 * Prevents unnecessary git diffs from e2e:generate.
 */
export function writeIfChanged(filePath: string, content: string): void {
  if (existsSync(filePath)) {
    const existing = readFileSync(filePath, "utf-8");
    if (existing === content) return;
  } else {
    mkdirSync(dirname(filePath), { recursive: true });
  }
  writeFileSync(filePath, content);
}

/**
 * Remove files from a directory that are NOT in the expected set.
 * Replaces the rmSync + recreate pattern to avoid deleting unchanged files.
 */
export function removeStaleFiles(dir: string, expectedFiles: Set<string>): void {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    if (!expectedFiles.has(entry)) {
      rmSync(`${dir}/${entry}`, { recursive: true, force: true });
    }
  }
}
