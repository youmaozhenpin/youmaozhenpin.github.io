/* GitHub Pages 没有服务器重写，用 404.html 承载单页应用，保证内页直接打开不白屏 */
import { copyFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const index = resolve(root, 'dist/index.html');
const fallback = resolve(root, 'dist/404.html');

if (existsSync(index)) {
  copyFileSync(index, fallback);
  console.log('404.html 已生成（单页应用回退）');
} else {
  console.error('未找到 dist/index.html，请先构建');
  process.exit(1);
}