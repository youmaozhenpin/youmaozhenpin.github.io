/* 构建前生成 sitemap.xml：新增产品/材料/行业会自动进站点地图 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/* 与 src/config/site.js 的 SITE_URL 保持一致 */
const SITE_URL = 'https://youmaozhenpin.vercel.app';

const readIds = (file) => {
  const source = readFileSync(resolve(root, 'src/data', file), 'utf8');
  return [...source.matchAll(/^\s*id:\s*'([^']+)'/gm)].map((m) => m[1]);
};

const staticPages = [
  { path: '/', priority: '1.0', freq: 'weekly' },
  { path: '/products', priority: '0.9', freq: 'weekly' },
  { path: '/floor-plans', priority: '0.7', freq: 'monthly' },
  { path: '/materials', priority: '0.7', freq: 'monthly' },
  { path: '/industries', priority: '0.7', freq: 'monthly' },
  { path: '/about', priority: '0.6', freq: 'monthly' },
  { path: '/knowledge', priority: '0.6', freq: 'monthly' },
  { path: '/contact', priority: '0.8', freq: 'monthly' },
  { path: '/privacy', priority: '0.2', freq: 'yearly' },
];

const detailPages = [
  ...readIds('products.js').map((id) => ({ path: `/products/${id}`, priority: '0.8', freq: 'monthly' })),
  ...readIds('materials.js').map((id) => ({ path: `/materials/${id}`, priority: '0.6', freq: 'monthly' })),
  ...readIds('industries.js').map((id) => ({ path: `/industries/${id}`, priority: '0.6', freq: 'monthly' })),
];

const today = new Date().toISOString().slice(0, 10);
const urls = [...staticPages, ...detailPages]
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.freq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n');

writeFileSync(
  resolve(root, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
);

console.log(`sitemap.xml 已生成：${staticPages.length + detailPages.length} 个地址`);