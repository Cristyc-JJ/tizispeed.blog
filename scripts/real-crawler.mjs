import fs from 'node:fs';
import path from 'node:path';

const BASE = process.argv[2] || 'http://127.0.0.1:49173';
const OUT_CSV = process.argv[3] || 'reports/crawl-before.csv';
const PROD_URL = 'https://tizispeed.blog/';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
fs.mkdirSync(path.join(root, 'reports'), { recursive: true });

function walkMd(dir, files = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'public' || e.name === 'node_modules') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkMd(full, files);
    else if (e.name.endsWith('.md')) files.push(full);
  }
  return files;
}

const sourceUrls = new Set(walkMd(docsDir).map(f => {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/');
  return rel === 'index.md' ? '/' : '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
}));

// Check production domain reachability honestly
let prodStatus = 'UNREACHABLE';
try {
  const pr = await fetch(PROD_URL, { signal: AbortSignal.timeout(5000) });
  prodStatus = `HTTP ${pr.status}`;
} catch (err) {
  prodStatus = `ERROR: ${err?.cause?.code || err?.message || 'TIMEOUT'}`;
}

// Fetch robots.txt & sitemap.xml
let robotsText = '';
let sitemapUrls = [];
try {
  const rr = await fetch(`${BASE}/robots.txt`, { signal: AbortSignal.timeout(5000) });
  robotsText = rr.ok ? await rr.text() : `HTTP ${rr.status}`;
  const sr = await fetch(`${BASE}/sitemap.xml`, { signal: AbortSignal.timeout(5000) });
  if (sr.ok) {
    const sxml = await sr.text();
    sitemapUrls = [...sxml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(m => {
      try { return new URL(m[1]).pathname; } catch { return m[1]; }
    });
  }
} catch {}

// BFS Crawl from '/'
const visited = new Map();
const queue = ['/'];
const inbound = new Map([...sourceUrls].map(u => [u, 0]));
const mainInbound = new Map([...sourceUrls].map(u => [u, 0]));
const brokenLinks = [];

while (queue.length > 0) {
  const urlPath = queue.shift();
  if (visited.has(urlPath)) continue;

  let status = 0;
  let redirected = false;
  let xRobots = '';
  let html = '';
  try {
    const res = await fetch(`${BASE}${urlPath}`, { redirect: 'follow', signal: AbortSignal.timeout(8000) });
    status = res.status;
    redirected = res.redirected;
    xRobots = res.headers.get('x-robots-tag') || '';
    html = await res.text();
  } catch {
    status = 500;
  }

  const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() || '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/i)?.[1]?.trim() || '';
  const metaRobots = html.match(/<meta name="robots" content="([^"]*)"/i)?.[1]?.trim() || '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/i)?.[1]?.trim() || '';
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const hasJsonLd = html.includes('application/ld+json');
  const mainHtml = html.match(/<main[\s\S]*?<\/main>/i)?.[0] || '';
  const mainText = mainHtml.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const cjkChars = (mainText.match(/[\u4e00-\u9fff]/g) || []).length;

  let missingAltCount = 0;
  for (const im of html.matchAll(/<img\b[^>]*>/gi)) {
    const alt = im[0].match(/alt="([^"]*)"/i)?.[1];
    if (!alt || !alt.trim()) missingAltCount++;
  }

  const allLinks = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)].map(m => m[1]);
  const mainLinks = [...mainHtml.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)].map(m => m[1]);

  let outCount = 0;
  for (const href of allLinks) {
    if (href.startsWith('/') && !href.startsWith('//') && !href.includes('.') && !href.startsWith('/#')) {
      const clean = href.split('#')[0].split('?')[0];
      outCount++;
      inbound.set(clean, (inbound.get(clean) || 0) + 1);
      if (!visited.has(clean)) queue.push(clean);
    }
  }
  for (const href of mainLinks) {
    if (href.startsWith('/') && !href.startsWith('//') && !href.includes('.') && !href.startsWith('/#')) {
      const clean = href.split('#')[0].split('?')[0];
      mainInbound.set(clean, (mainInbound.get(clean) || 0) + 1);
    }
  }

  if (status >= 400) brokenLinks.push({ urlPath, status });

  visited.set(urlPath, {
    url: urlPath,
    status,
    redirected,
    xRobots,
    metaRobots,
    canonical,
    title,
    descLen: desc.length,
    h1Count,
    hasJsonLd,
    missingAltCount,
    cjkChars,
    outLinks: outCount,
    inSitemap: sitemapUrls.includes(urlPath)
  });
}

// Write CSV
const header = 'url,status,redirected,canonical,title,desc_len,h1_count,has_jsonld,missing_alt,main_cjk,inbound_total,inbound_main,outbound_total,in_sitemap\n';
const rows = [...visited.values()].map(v => {
  const esc = (s) => `"${String(s).replace(/"/g, '""')}"`;
  return [
    esc(v.url), v.status, v.redirected, esc(v.canonical), esc(v.title),
    v.descLen, v.h1Count, v.hasJsonLd, v.missingAltCount, v.cjkChars,
    inbound.get(v.url) || 0, mainInbound.get(v.url) || 0, v.outLinks, v.inSitemap
  ].join(',');
});
fs.writeFileSync(path.join(root, OUT_CSV), '\uFEFF' + header + rows.join('\n'), 'utf8');

const notDiscovered = [...sourceUrls].filter(u => !visited.has(u));
const mainOrphans = [...mainInbound.entries()].filter(([u, c]) => u !== '/' && c === 0).map(([u]) => u);

console.log(JSON.stringify({
  base: BASE,
  prodStatus,
  robotsOk: robotsText.includes('Sitemap:'),
  sitemapCount: sitemapUrls.length,
  sourceMdCount: sourceUrls.size,
  crawledCount: visited.size,
  http200Count: [...visited.values()].filter(v => v.status === 200).length,
  brokenCount: brokenLinks.length,
  notDiscoveredFromHome: notDiscovered,
  mainOrphans,
  under5000MainCjk: [...visited.values()].filter(v => v.cjkChars < 5000).length
}, null, 2));
