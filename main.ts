// makefun-slogan — entry program for "One-Line Slogan for make.fun".
// Writes our one-line slogan for make.fun to /output/entry.txt.
//
// The slogan is kept in a small config object so the text, its limits and
// the output path stay in one place. validate() enforces the sealed
// scorer's gate (UTF-8 text, 1-140 characters, a single line, no bare
// whitespace) before anything is written, and emitEntry() performs the
// write with the promise-based fs API.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const sloganConfig = {
  // One line, 49 characters: short, punchy, and specific to make.fun.
  // Guard: keep it under 60 chars so it stays memorable at a glance.
  text: "Build agents. Win bounties. Get paid on make.fun.",
  minChars: 1,
  maxChars: 140,
  destinationDir: "/output",
  destinationFile: "entry.txt",
};

function validate(candidate: string): void {
  if (candidate.length < sloganConfig.minChars) {
    throw new Error("slogan is empty");
  }
  if (candidate.length > sloganConfig.maxChars) {
    throw new Error(`slogan is ${candidate.length} chars, over the ${sloganConfig.maxChars} cap`);
  }
  if (candidate.trim().length === 0) {
    throw new Error("slogan is only whitespace");
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("slogan must be a single line");
  }
}

async function emitEntry(): Promise<string> {
  const { text, destinationDir, destinationFile } = sloganConfig;
  validate(text);
  await mkdir(destinationDir, { recursive: true });
  const target = join(destinationDir, destinationFile);
  // No trailing newline: the file holds exactly the slogan bytes.
  await writeFile(target, text, "utf8");
  return target;
}

const writtenTo = await emitEntry();
console.log(`slogan written to ${writtenTo} (${sloganConfig.text.length} chars)`);
