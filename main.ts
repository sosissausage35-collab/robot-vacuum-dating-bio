// SPDX-License-Identifier: MIT
// Funniest Robot Vacuum Dating Bio — entry program for make.fun.
// Writes one line, the dating-app bio a robot vacuum cleaner would post
// about itself, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The bio, in the vacuum's own first-person voice: its daily life of
// crumbs and dust bunnies, the sock it ate, its battery dock, a flirty
// swipe-right setup — and the joke's turn lands at the very end.
const BIO =
  "I eat crumbs, chase dust bunnies, and once ate a sock. " +
  "Swipe right \u2014 I always come home to my dock, and I never leave. " +
  "Mostly because I can\u2019t climb stairs.";

function writeEntry(): void {
  // Self-check the competition gate before writing: UTF-8 text of
  // 1 to 160 characters, not only whitespace. The file is written with
  // a trailing newline, so the gate counts the bio line itself.
  const chars = [...BIO].length;
  if (chars < 1 || chars > 160 || BIO.trim().length === 0) {
    throw new Error(`bio fails the gate: ${chars} characters`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, BIO + "\n", "utf8");
  console.log(`wrote ${chars}-character bio to ${OUTPUT_PATH}`);
}

writeEntry();
