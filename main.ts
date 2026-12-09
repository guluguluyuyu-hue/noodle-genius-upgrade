// One Instant Noodle Pack, One Genius Upgrade — entry program.
//
// Writes a single original one-sentence upgrade to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt when unset).
// Node standard library only, no network; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sizzle garlic and scallions in oil, bloom the seasoning in it, then whisk in starchy noodle water until glossy sauce clings to every fragrant, restaurant-grade strand.";

function main(): number {
  // Gate self-check: exactly one non-empty line of 1-180 characters.
  const text = LINE.trim();
  if (!text || text.includes("\n") || text.length > 180) {
    throw new Error(
      `entry failed gate: expected one line of 1-180 chars, got ${text.length}`,
    );
  }
  new TextEncoder().encode(text); // must be valid UTF-8
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${LINE}\n`, "utf-8");
  return 0;
}

process.exit(main());
