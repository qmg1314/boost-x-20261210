// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the
// repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts
// themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of
// make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the
// house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
//
// The POSTS.json in this repository holds the four quote posts @odocsq published for this bounty, each quoting a
// different @makefunai pool post and each liked from the same account before submission.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Validate the entry before copying it, so a malformed POSTS.json fails
// loudly instead of being handed to the house as a broken list. The
// validation reads only the repository's own file: no network, no wall
// clock, no files outside the repository, and the same input always
// produces the same output bytes.
function validatePosts(path: string): void {
  const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
  if (
    typeof parsed !== 'object' ||
    parsed === null ||
    !Array.isArray((parsed as { posts?: unknown }).posts) ||
    (parsed as { posts: unknown[] }).posts.length < 1 ||
    (parsed as { posts: unknown[] }).posts.length > 4 ||
    !(parsed as { posts: unknown[] }).posts.every(
      (p) => typeof p === 'string' && /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+/.test(p),
    )
  ) {
    throw new Error('POSTS.json must hold {"posts": [...]} with 1 to 4 https://x.com/<handle>/status/<id> addresses');
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  const source = join(BOT_DIR, 'POSTS.json');
  validatePosts(source);
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
