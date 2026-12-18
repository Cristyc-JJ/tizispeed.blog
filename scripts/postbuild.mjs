import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const distDir = path.join(docsDir, '.vitepress', 'dist');
const SITE_URL = 'https://tizispeed.blog';

function walkMd(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMd(full, files);
    else if (entry.name.endsWith('.md')) files.push(full);
  }
  return files;
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const meta = { title: '', description: '' };
  if (match) {
    const fm = match[1];
    const t = fm.match(/^title:\s*(.+)$/m);
    const d = fm.match(/^description:\s*(.+)$/m);
    if (t) meta.title = t[1].trim().replace(/^["']|["']$/g, '');
    if (d) meta.description = d[1].trim().replace(/^["']|["']$/g, '');
  }
  return meta;
}

function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const mdFiles = walkMd(docsDir);
const items = mdFiles
  .map((f) => {
    const rel = path.relative(docsDir, f).replace(/\\/g, '/');
    const urlPath = rel === 'index.md' ? '/' : '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
    const raw = fs.readFileSync(f, 'utf8');
    const meta = parseFrontmatter(raw);
    return {
      title: meta.title || urlPath,
      description: meta.description || meta.title || urlPath,
      link: `${SITE_URL}${urlPath}`
    };
  })
  .slice(0, 40);

const now = new Date().toUTCString();
const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>梯子极速 (tizispeed.blog)</title>
  <link>${SITE_URL}/</link>
  <description>中文梯子推荐、12 家品牌档案核验、线路架构科普与套餐成本指南。</description>
  <language>zh-CN</language>
  <lastBuildDate>${now}</lastBuildDate>
  <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items
  .map(
    (item) => `  <item>
    <title>${escapeXml(item.title)}</title>
    <link>${escapeXml(item.link)}</link>
    <guid>${escapeXml(item.link)}</guid>
    <description>${escapeXml(item.description)}</description>
  </item>`
  )
  .join('\n')}
</channel>
</rss>
`;

if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'rss.xml'), rss, 'utf8');
  fs.writeFileSync(path.join(docsDir, 'public', 'rss.xml'), rss, 'utf8');
  const builtSitemap = path.join(distDir, 'sitemap.xml');
  if (fs.existsSync(builtSitemap)) {
    fs.copyFileSync(builtSitemap, path.join(docsDir, 'public', 'sitemap.xml'));
  }
  console.log(`Generated rss.xml (${items.length} items) and synced sitemap.xml to docs/public/.`);
} else {
  console.error('dist directory not found:', distDir);
  process.exit(1);
}
