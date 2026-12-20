// Entry program for boost-x-daily-20261220-2000, built 21 December 2026.
// POSTS.json lists four @mulan2009 quotes, newest target first: SpaceJump
// (2134561356611563936), CodeSpring (2134494021510918246), Tiny Harvest
// (2134386836470653401) and Git City (2134279904997027985). Each target
// post was liked from @mulan2009 before its quote went up, and each quote
// carries @makefunai plus one play code for this bounty. Places come from
// the counts X shows at the deadline, so this program only validates the
// list and copies it byte for byte into the output folder.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const listFile = join(inputDir, 'POSTS.json');

function stop(reason: string): never {
  console.error(`boost-x 20261220 entry: ${reason}`);
  process.exit(1);
}

let raw = '';
try {
  raw = readFileSync(listFile, 'utf8');
} catch {
  stop(`cannot read POSTS.json under ${inputDir}`);
}
if (raw.trim() === '') stop('POSTS.json is empty');

let parsed: { posts?: unknown };
try {
  parsed = JSON.parse(raw) as { posts?: unknown };
} catch {
  stop('POSTS.json does not parse as JSON');
}

const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  stop('expected between one and four post addresses');
}

const addressShape = /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const ids = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string') stop('every address must be text');
  const parts = addressShape.exec(post);
  if (!parts) stop(`bad X status address: ${post}`);
  if (parts[1].toLowerCase() !== 'mulan2009') {
    stop('all quotes must be from @mulan2009');
  }
  if (ids.has(parts[2])) stop(`duplicate status id ${parts[2]}`);
  ids.add(parts[2]);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(listFile, join(outputDir, 'POSTS.json'));
console.log(`boost-x 20261220 entry: copied ${posts.length} quote addresses`);
