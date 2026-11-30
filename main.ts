// One Word for Monday — the graded artifact is $MAKEFUN_OUTPUT_DIR/entry.txt:
// a single word, UTF-8, 1 to 20 characters, not only whitespace (competition.yaml).
// The word is "Alarmageddon" (12 chars): the Monday alarm as the end of the world.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const WORD = 'Alarmageddon';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? './output';

// Gate: one word, 1-20 chars, no spaces, not only whitespace. Fail loudly
// and write/print nothing if violated.
if (WORD.length < 1 || WORD.length > 20 || /\s/.test(WORD) || WORD.trim().length === 0) {
  console.error(`word fails the 1-20 char single-word gate: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, WORD, 'utf8');

// Read-back self-check: the graded file must be exactly the word —
// same chars, same bytes, and still inside the 1-20 char single-word gate.
const written = readFileSync(entryPath, 'utf8');
if (written !== WORD) {
  console.error(`entry.txt mismatch: wrote ${JSON.stringify(WORD)}, read back ${JSON.stringify(written)}`);
  process.exit(1);
}
if (Buffer.byteLength(written, 'utf8') !== Buffer.byteLength(WORD, 'utf8')) {
  console.error(`entry.txt byte-length mismatch: expected ${Buffer.byteLength(WORD, 'utf8')}, got ${Buffer.byteLength(written, 'utf8')}`);
  process.exit(1);
}
if (written.length < 1 || written.length > 20 || /\s/.test(written)) {
  console.error(`entry.txt fails the 1-20 char single-word gate on read-back: ${JSON.stringify(written)}`);
  process.exit(1);
}

console.log(WORD);
