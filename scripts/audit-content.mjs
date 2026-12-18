import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const docsDir = path.join(root, 'docs');

const BANNED_PHRASES = [
  '在当今数字时代',
  '随着互联网的快速发展',
  '随着科技不断进步',
  '本文将为你详细介绍',
  '总而言之，选择适合自己的才是最好的'
];

function walkMd(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMd(full, files);
    else if (entry.name.endsWith('.md')) files.push(full);
  }
  return files;
}

const files = walkMd(docsDir);
const report = [];
const bannedHits = [];
const titleMap = new Map();

for (const file of files) {
  const rel = path.relative(docsDir, file).replace(/\\/g, '/');
  const raw = fs.readFileSync(file, 'utf8');
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const titleMatch = fmMatch ? fmMatch[1].match(/^title:\s*(.+)$/m) : null;
  const title = titleMatch ? titleMatch[1].trim() : rel;

  if (titleMap.has(title)) {
    report.push({ type: 'DUPLICATE_TITLE', file: rel, duplicateOf: titleMap.get(title), title });
  } else {
    titleMap.set(title, rel);
  }

  for (const phrase of BANNED_PHRASES) {
    if (raw.includes(phrase)) {
      bannedHits.push({ file: rel, phrase });
    }
  }

  const body = raw.replace(/^---[\s\S]*?---/, '').replace(/<[^>]+>/g, '').trim();
  const cjkCount = (body.match(/[\u4e00-\u9fff]/g) || []).length;
  const wordCount = body.replace(/\s+/g, '').length;
  report.push({ file: rel, title, cjkChars: cjkCount, nonSpaceChars: wordCount });
}

const brandsData = JSON.parse(fs.readFileSync(path.join(root, 'data', 'brands.json'), 'utf8'));
const brandProfiles = brandsData.brands.map((b) => {
  const p = path.join(docsDir, 'brands', `${b.id}.md`);
  return { id: b.id, name: b.name, exists: fs.existsSync(p), url: b.affiliateUrl };
});

console.log(JSON.stringify({
  totalMarkdownPages: files.length,
  bannedPhraseHits: bannedHits,
  brandPagesVerified: brandProfiles.every((x) => x.exists),
  brandCount: brandProfiles.length,
  pages: report
}, null, 2));
