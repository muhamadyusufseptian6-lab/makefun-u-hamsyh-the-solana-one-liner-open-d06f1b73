// The Solana One-Liner Open — entry program.
// Writes one line of copy pitching Solana to /output/entry.txt.
// The line's concrete detail is Solana's ~400 ms block time, staged as a
// tap-to-pay coffee so a reader outside crypto can picture it in one beat.
// Node 22, stdlib only, deterministic: every run writes the same bytes.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tap to pay for coffee — Solana settles it in 400 milliseconds, before your thumb even leaves the screen.";

const OUT_DIR = "/output";

function main(): void {
  // Empty /output's contents without deleting or recreating the directory.
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }
  if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
    throw new Error("entry line must be 1-200 non-whitespace characters");
  }
  writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
}

main();
