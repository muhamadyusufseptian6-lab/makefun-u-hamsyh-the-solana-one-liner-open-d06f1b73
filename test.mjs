// TDD-lite tests for the Solana One-Liner Open entry program.
// Kit requirements under test:
//  1. main.ts exits 0.
//  2. It writes one text to /output/entry.txt.
//  3. entry.txt is UTF-8 text of 1-200 characters, not only white space.
//  4. The text is a single line (one-liner).
//  5. Two runs from a clean state are byte-identical (deterministic).
//  6. The line names Solana and one concrete, true Solana detail.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const ENTRY_DIR = new URL(".", import.meta.url).pathname;
const OUT_FILE = "/output/entry.txt";

function runMain() {
  return spawnSync("node", ["main.ts"], { cwd: ENTRY_DIR, encoding: "utf8" });
}

test("main.ts exits 0", () => {
  const r = runMain();
  assert.equal(r.status, 0, r.stderr);
});

test("entry.txt exists and is 1-200 non-whitespace characters", () => {
  runMain();
  assert.ok(existsSync(OUT_FILE), "/output/entry.txt must exist");
  const text = readFileSync(OUT_FILE, "utf8");
  assert.ok(text.length >= 1 && text.length <= 200, `length ${text.length} must be 1-200`);
  assert.ok(text.trim().length > 0, "must not be only white space");
});

test("entry.txt is a single line", () => {
  runMain();
  const text = readFileSync(OUT_FILE, "utf8");
  assert.ok(!text.includes("\n"), "one-liner must contain no newline");
});

test("two runs are byte-identical", () => {
  runMain();
  const first = readFileSync(OUT_FILE);
  runMain();
  const second = readFileSync(OUT_FILE);
  assert.ok(first.equals(second), "runs must be byte-identical");
});

test("line names Solana and one concrete Solana detail", () => {
  runMain();
  const text = readFileSync(OUT_FILE, "utf8");
  assert.ok(text.includes("Solana"), "must name Solana");
  assert.ok(text.includes("400 milliseconds"), "must name a concrete Solana detail");
});
