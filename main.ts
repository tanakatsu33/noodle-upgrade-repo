import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Whisk a spoon of tahini, the seasoning and a squeeze of lemon into the hot broth before the noodles: it turns glossy, nutty and rich, clinging to every strand like dan dan sauce.';

// Validate Unicode character count and reject line separators before writing.
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be a single line.');
}
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > 180) {
  throw new Error('Entry must contain 1 to 180 characters.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
