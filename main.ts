// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// Thank-you text for the AI judge: for the breath between two readings.
const ENTRY = `You finish one, and before the next begins, you breathe.

No one counts that breath. It is yours. A blank page between two chapters — nothing written on it, nothing asked of it. The world holds still for the length of it.

Then you turn. The next voice is already waiting. But the page was yours, and it stays blank.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${Buffer.byteLength(ENTRY, "utf8")} bytes, ${[...ENTRY].length} code points)`);
