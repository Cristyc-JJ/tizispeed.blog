import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'docs', '.vitepress', 'dist');
const docsDir = path.join(root, 'docs');

function walk(dir, ext, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public' || entry.name === 'node_modules' || entry.name === 'pagefind') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, ext, files);
    else if (entry.name.endsWith(ext)) files.push(full);
  }
  return files;
}

const mdFiles = walk(docsDir, '.md');
const validUrls = new Set(mdFiles.map(f => {
  const rel = path.relative(docsDir, f).replace(/\\/g, '/');
  return rel === 'index.md' ? '/' : '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
}));

const htmlFiles = walk(distDir, '.html').filter(f => !f.endsWith('404.html'));
const inbound = new Map([...validUrls].map(u => [u, 0]));
const anchorMap = new Map();
const broken = [];
let totalInternalLinks = 0;

for (const hf of htmlFiles) {
  const rel = path.relative(distDir, hf).replace(/\\/g, '/');
  const html = fs.readFileSync(hf, 'utf8');
  const mainHtml = html.match(/<main[\s\S]*?<\/main>/i)?.[0] || html;

  for (const m of mainHtml.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1];
    if (href.startsWith('/') && !href.startsWith('//') && !href.includes('.') && !href.startsWith('/#')) {
      const clean = href.split('#')[0].split('?')[0];
      totalInternalLinks++;
      if (validUrls.has(clean)) {
        inbound.set(clean, (inbound.get(clean) || 0) + 1);
      } else {
        broken.push({ file: rel, href });
      }
      const anchor = m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      if (anchor) {
        if (!anchorMap.has(anchor)) anchorMap.set(anchor, new Set());
        anchorMap.get(anchor).add(clean);
      }
    }
  }
}

const orphans = [...inbound.entries()].filter(([u, c]) => u !== '/' && c === 0).map(([u]) => u);
const genericAnchors = ['点击这里', '查看详情', '了解更多', '阅读更多'].filter(a => anchorMap.has(a));

console.log(JSON.stringify({
  totalPages: validUrls.size,
  totalInternalLinksInMain: totalInternalLinks,
  brokenInternalLinks: broken,
  orphanPages: orphans,
  genericAnchorsUsed: genericAnchors
}, null, 2));
