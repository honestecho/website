/**
 * IndexNow ping: tells Bing (and the engines that share IndexNow) which honestecho.com
 * pages changed, so they recrawl them without waiting for their own schedule. Bing's
 * index feeds Copilot and ChatGPT search; Google does not use IndexNow.
 *
 * It reads the LIVE sitemap, not dist/, so it only ever submits what production serves.
 * A URL is submitted when it is new or its <lastmod> differs from the last accepted
 * submission recorded in the state file. Run it after a deploy is live:
 *
 *   node scripts/indexnow.mjs --state <path-to-state.json> [--dry-run]
 *
 * The daily list refresh (~/.claude-os/he-list-refresh.ps1) runs it, so a change that moves
 * a page's sitemap lastmod is submitted within a day, whichever deploy path shipped it.
 * Limits: lastmod is a date, so a second change on an already-submitted date is not
 * resubmitted, and a page whose lastmod is absent is submitted only once.
 * Exit 0 = submitted or nothing changed.
 */
import { readFileSync, writeFileSync, renameSync, existsSync } from 'fs';

const HOST = 'honestecho.com';
const KEY = 'b302296a3605ee9c4ecaa99d3bcba60d'; // public/<KEY>.txt, live since 2026-07-27
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP = `https://${HOST}/sitemap.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const args = process.argv.slice(2);
const stateIdx = args.indexOf('--state');
const statePath = stateIdx >= 0 ? args[stateIdx + 1] : null;
const dryRun = args.includes('--dry-run');
if (!statePath) {
  console.error('indexnow: --state <path> is required');
  process.exit(2);
}

async function get(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000), headers: { 'cache-control': 'no-cache' } });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
}

try {
  // The engines fetch the key file to prove we own the host; check it first so a
  // missing file reads as that, not as an unexplained 403 from the endpoint.
  if ((await get(KEY_LOCATION)).trim() !== KEY) throw new Error(`${KEY_LOCATION} does not hold the key`);

  const xml = await get(SITEMAP);
  const live = {};
  for (const [, block] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1];
    if (!loc || new URL(loc).host !== HOST) continue;
    live[loc] = block.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? '';
  }
  if (!Object.keys(live).length) throw new Error('the live sitemap lists no URLs');

  const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf-8')) : {};
  const changed = Object.keys(live).filter(u => state[u] !== live[u]);
  if (!changed.length) {
    console.log(`indexnow: 0 of ${Object.keys(live).length} URLs changed, nothing submitted`);
    process.exit(0);
  }
  if (dryRun) {
    console.log(`indexnow (dry run): would submit ${changed.length}:\n  ${changed.join('\n  ')}`);
    process.exit(0);
  }

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: changed }),
    signal: AbortSignal.timeout(30_000),
  });
  // 200 = accepted, 202 = accepted, key validation pending. Anything else is a failure.
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }

  for (const u of changed) state[u] = live[u];
  const tmp = `${statePath}.tmp`;
  writeFileSync(tmp, JSON.stringify(state, null, 2));
  renameSync(tmp, statePath);
  console.log(`indexnow: submitted ${changed.length} of ${Object.keys(live).length} URLs (HTTP ${res.status})`);
} catch (err) {
  console.error(`indexnow: FAILED: ${err.message}`);
  process.exit(1);
}
