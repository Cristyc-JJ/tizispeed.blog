import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const distDir = path.join(docsDir, '.vitepress', 'dist');
const SITE_URL = 'https://tizispeed.blog';

function walk(dir, ext, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public' || entry.name === 'node_modules' || entry.name === 'pagefind') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, ext, files);
    else if (entry.name.endsWith(ext)) files.push(full);
  }
  return files;
}

function countEffectiveCjk(mdRaw) {
  let s = mdRaw
    .replace(/^---[\s\S]*?---/, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/[^\s)]+/g, '')
    .replace(/[#>*`|\-\[\]()!]/g, ' ');
  return (s.match(/[\u4e00-\u9fff]/g) || []).length;
}

const mdFiles = walk(docsDir, '.md');
const htmlFiles = walk(distDir, '.html').filter(f => !f.endsWith('404.html'));

const mdStats = mdFiles.map(f => {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/');
  const raw = fs.readFileSync(f, 'utf8');
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
  const title = fm.match(/^title:\s*(.+)$/m)?.[1]?.trim() || '';
  const desc = fm.match(/^description:\s*(.+)$/m)?.[1]?.trim() || '';
  const h1Count = (raw.match(/^#\s+.+$/gm) || []).length;
  const effectiveCjk = countEffectiveCjk(raw);
  const url = rel === 'index.md' ? '/' : '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
  return { rel, url, title, desc, h1Count, effectiveCjk };
});

const htmlChecks = [];
const inboundCounts = new Map();
for (const m of mdStats) inboundCounts.set(m.url, 0);

const validUrls = new Set(mdStats.map(m => m.url));
const brokenLinks = [];
const missingAlt = [];
const missingCanonical = [];
const missingJsonLd = [];
const multiH1Html = [];

for (const hf of htmlFiles) {
  const rel = path.relative(distDir, hf).replace(/\\/g, '/');
  const html = fs.readFileSync(hf, 'utf8');
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
  if (!canonical) missingCanonical.push(rel);
  if (!html.includes('application/ld+json')) missingJsonLd.push(rel);
  const h1s = (html.match(/<h1\b/gi) || []).length;
  if (h1s !== 1) multiH1Html.push({ file: rel, h1s });

  for (const im of html.matchAll(/<img\b[^>]*>/gi)) {
    const tag = im[0];
    const alt = tag.match(/alt="([^"]*)"/i)?.[1];
    if (!alt || !alt.trim()) missingAlt.push({ file: rel, tag: tag.slice(0, 80) });
  }

  for (const am of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)) {
    const href = am[1];
    if (href.startsWith('/') && !href.startsWith('//') && !href.includes('.') && !href.startsWith('/#')) {
      const clean = href.split('#')[0].split('?')[0];
      if (validUrls.has(clean)) {
        inboundCounts.set(clean, (inboundCounts.get(clean) || 0) + 1);
      } else {
        brokenLinks.push({ file: rel, href });
      }
    }
  }
}

const orphans = [...inboundCounts.entries()].filter(([u, c]) => u !== '/' && c === 0).map(([u]) => u);
const under5000 = mdStats.filter(m => m.effectiveCjk < 5000).map(m => ({ url: m.url, cjk: m.effectiveCjk }));

console.log(JSON.stringify({
  totalMd: mdStats.length,
  totalHtml: htmlFiles.length,
  missingCanonicalCount: missingCanonical.length,
  missingJsonLdCount: missingJsonLd.length,
  multiH1Html,
  missingAltCount: missingAlt.length,
  brokenLinksCount: brokenLinks.length,
  brokenLinks: brokenLinks.slice(0, 10),
  orphanPages: orphans,
  under5000Count: under5000.length,
  minCjk: Math.min(...mdStats.map(m => m.effectiveCjk)),
  maxCjk: Math.max(...mdStats.map(m => m.effectiveCjk)),
  avgCjk: Math.round(mdStats.reduce((a, b) => a + b.effectiveCjk, 0) / mdStats.length)
}, null, 2));
