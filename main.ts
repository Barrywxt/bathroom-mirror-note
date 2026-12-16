// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// A sticky note for a partner, found half-asleep at the sink:
// it opens on what the mirror actually shows, then turns warm.
import fs from 'node:fs';
import path from 'node:path';

// Final note, trimmed to fit the 140-character gate without losing
// the beats: greeting, toothpaste on the chin (what the mirror shows),
// coffee ready (the kindness), and marrying her again before brushing
// (the warm vow that lands as the joke).
const note =
  "Morning, gorgeous — yes, that's toothpaste on your chin, " +
  "no, I don't care, coffee's ready, " +
  "and I'd marry you again before brushing.";

// Competition gate: UTF-8 text of 1 to 140 characters, one line.
if (!note.trim() || note.length < 1 || note.length > 140) {
  throw new Error(`Note must be 1-140 characters, got ${note.length}`);
}
if (note.includes('\n')) {
  throw new Error('Note must be a single line');
}

const dir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, 'entry.txt');
fs.writeFileSync(out, note, 'utf8');

const written = fs.readFileSync(out, 'utf8');
if (written !== note) {
  throw new Error('Written entry does not match the note');
}
// Read-back above guards against a truncated or re-encoded write;
// only then report success, with the character count for the gate.
console.log(`Wrote bathroom-mirror note (${note.length} chars) to ${out}`);
console.log(note);
