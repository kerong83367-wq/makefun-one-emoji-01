// One emoji, one smile, written to /output/entry.txt.
// Node 22, standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// when run outside the grader. Every run writes the same bytes.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = '😊';

// The competition gate for this entry: exactly one emoji.
function checkEntry(line: string): void {
  if ([...line].length !== 1) {
    console.error('entry must be exactly one emoji');
    process.exit(1);
  }
}

checkEntry(LINE);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// No trailing newline: the file is exactly the emoji, nothing more.
