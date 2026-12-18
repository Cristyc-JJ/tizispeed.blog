import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const brandLogosDir = path.join(root, 'docs', 'public', 'brand-logos');
const siteLogoDir = path.join(root, 'docs', 'public', 'logo');

fs.mkdirSync(brandLogosDir, { recursive: true });
fs.mkdirSync(siteLogoDir, { recursive: true });

// Site logo: 梯子极速 (4D Speed Racing Light Glacier Edition)
const siteLogoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 56" width="240" height="56" fill="none">
  <defs>
    <linearGradient id="ts-track" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0284C7"/>
      <stop offset="55%" stop-color="#0066FF"/>
      <stop offset="100%" stop-color="#38BDF8"/>
    </linearGradient>
  </defs>
  <rect x="2" y="6" width="44" height="44" rx="10" fill="#F8FAFC" stroke="url(#ts-track)" stroke-width="2"/>
  <path d="M12 40L22 16H28L18 40H12Z" fill="url(#ts-track)"/>
  <path d="M24 40L34 16H40L30 40H24Z" fill="#061021" fill-opacity="0.88"/>
  <path d="M8 28H42" stroke="#0066FF" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="58" y="29" fill="#061021" font-family="PingFang SC, Microsoft YaHei, Inter, sans-serif" font-size="21" font-weight="800" letter-spacing="1.5">梯子极速</text>
  <text x="58" y="45" fill="#0066FF" font-family="JetBrains Mono, Consolas, monospace" font-size="10.5" font-weight="700" letter-spacing="2">TIZISPEED.BLOG</text>
</svg>
`;
fs.writeFileSync(path.join(siteLogoDir, 'tizispeed-logo.svg'), siteLogoSvg, 'utf8');

const brands = [
  { id: 'edgenova', name: '边缘节点', code: '01', accent: '#0066FF', featured: true },
  { id: 'jilianyun', name: '极连云', code: '02', accent: '#0284C7', featured: false },
  { id: 'guangnianti', name: '光年梯', code: '03', accent: '#0066FF', featured: false },
  { id: 'sujie', name: '速界', code: '04', accent: '#0284C7', featured: false },
  { id: 'kuaili', name: '快狸', code: '05', accent: '#0EA5E9', featured: false },
  { id: 'kexinyun', name: '可信云', code: '06', accent: '#0066FF', featured: false },
  { id: 'yunjiexian', name: '云界线', code: '07', accent: '#0284C7', featured: false },
  { id: 'dalaoyun', name: '大佬云', code: '08', accent: '#0EA5E9', featured: false },
  { id: 'huanqiuti', name: '环球梯', code: '09', accent: '#0066FF', featured: false },
  { id: 'shandianshu', name: '闪电鼠', code: '10', accent: '#0284C7', featured: false },
  { id: 'liulianyun', name: '榴莲云', code: '11', accent: '#0EA5E9', featured: false },
  { id: 'shenxing', name: '神行加速', code: '12', accent: '#0066FF', featured: false },
];

for (const b of brands) {
  const borderStroke = b.featured ? '#0066FF' : 'rgba(100, 116, 139, 0.35)';
  const fontSize = b.name.length >= 4 ? '18' : '21';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 64" width="200" height="64" fill="none">
  <rect x="1.5" y="1.5" width="197" height="61" rx="10" fill="#FFFFFF" fill-opacity="0.95" stroke="${borderStroke}" stroke-width="1.5"/>
  <path d="M12 46L22 18H29L19 46H12Z" fill="${b.accent}"/>
  <path d="M24 46L34 18H39L29 46H24Z" fill="#061021" fill-opacity="0.82"/>
  <text x="50" y="34" fill="#061021" font-family="PingFang SC, Microsoft YaHei, Inter, sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="1">${b.name}</text>
  <text x="50" y="50" fill="#475569" font-family="JetBrains Mono, Consolas, monospace" font-size="10" letter-spacing="1.2">NO.${b.code} · WORDMARK</text>
</svg>
`;
  fs.writeFileSync(path.join(brandLogosDir, `${b.id}.svg`), svg, 'utf8');
}

console.log(`Generated light-theme site logo and ${brands.length} brand logos.`);
