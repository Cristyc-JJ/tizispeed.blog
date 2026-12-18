import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tizispeed.blog';
const KEY = 'e0f81ed6d5d3431db4e01bb8ae986513';
const KEY_URL = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.join(process.cwd(), 'docs', 'public', 'sitemap.xml');

// 1. Verify local key file
const localKey = fs.readFileSync(path.join(process.cwd(), 'docs', 'public', `${KEY}.txt`), 'utf8').trim();
if (localKey !== KEY) {
  console.error('Local key mismatch');
  process.exit(1);
}

// 2. Verify live production key file before submitting
let liveOk = false;
try {
  const res = await fetch(KEY_URL, { signal: AbortSignal.timeout(8000) });
  const body = (await res.text()).trim();
  if (res.ok && body === KEY) {
    liveOk = true;
  } else {
    console.log(JSON.stringify({ step: 'verify_live_key', url: KEY_URL, status: res.status, matched: body === KEY }));
  }
} catch (err) {
  console.log(JSON.stringify({ step: 'verify_live_key', url: KEY_URL, error: err?.cause?.code || err?.message || 'UNREACHABLE' }));
}

if (!liveOk) {
  console.log('Production key file is not live yet. Deploy to Cloudflare Pages and bind tizispeed.blog first, then re-run: node scripts/submit-indexnow.mjs');
  process.exit(0);
}

// 3. Extract URLs from sitemap.xml and submit to IndexNow
const sxml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...sxml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(m => m[1]);

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_URL,
  urlList
};

const subRes = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(15000)
});

const subBody = await subRes.text();
console.log(JSON.stringify({
  step: 'submit_indexnow',
  endpoint: 'https://api.indexnow.org/indexnow',
  httpStatus: subRes.status,
  submittedUrls: urlList.length,
  responseBody: subBody
}, null, 2));
