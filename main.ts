// Entry for post-x-promote-make-your-own-bounty-01 (Node 22, standard library only).
// The entry is the X post itself; this program only hands its address to the gate:
// it copies POST.json from the repository root to /output/POST.json, nothing more.
//
// Local run (outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Refuse a POST.json that is not a JSON object with an https url, so a
// broken placeholder never reaches the gate as if it were a post.
const post = JSON.parse(readFileSync(join(botDir, 'POST.json'), 'utf8')) as unknown;
if (typeof post !== 'object' || post === null || typeof (post as { url?: unknown }).url !== 'string' || !(post as { url: string }).url.startsWith('https://')) {
  console.error('POST.json has no https url; refusing to copy it.');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, 'POST.json'), join(outDir, 'POST.json'));
console.log('POST.json copied to', join(outDir, 'POST.json'));
