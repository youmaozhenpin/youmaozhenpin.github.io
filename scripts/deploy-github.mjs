/* 用 GitHub REST API 直接提交 dist 内容（本机没装 git 时的替代方案）
 * 用法：GH_TOKEN=xxx node scripts/deploy-github.mjs [owner/repo]
 */
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(root, 'dist');
const REPO = process.argv[2] || 'youmaozhenpin/youmaozhenpin.github.io';
const TOKEN = process.env.GH_TOKEN;

if (!TOKEN) {
  console.error('缺少 GH_TOKEN 环境变量');
  process.exit(1);
}

const api = async (path, options = {}) => {
  const res = await fetch(`https://api.github.com${path}`, {
    ...options,
    headers: {
      Authorization: `token ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    throw new Error(`${options.method || 'GET'} ${path} -> ${res.status} ${data?.message || ''}`);
  }
  return data;
};

const walk = (dir, files = []) => {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
};

const SKIP = new Set(['_redirects']);

const main = async () => {
  const repo = await api(`/repos/${REPO}`);
  const branch = repo.default_branch;
  console.log(`仓库：${REPO}　分支：${branch}`);

  const ref = await api(`/repos/${REPO}/git/ref/heads/${branch}`);
  const parentSha = ref.object.sha;
  const parent = await api(`/repos/${REPO}/git/commits/${parentSha}`);
  console.log(`当前提交：${parentSha.slice(0, 7)}`);

  const files = walk(DIST).filter((f) => !SKIP.has(relative(DIST, f)));
  console.log(`待上传文件：${files.length} 个`);

  let done = 0;
  const treeItems = [];
  const queue = [...files];
  const worker = async () => {
    while (queue.length) {
      const file = queue.shift();
      const path = relative(DIST, file).split('\\').join('/');
      const content = readFileSync(file).toString('base64');
      const blob = await api(`/repos/${REPO}/git/blobs`, {
        method: 'POST',
        body: JSON.stringify({ content, encoding: 'base64' }),
      });
      treeItems.push({ path, mode: '100644', type: 'blob', sha: blob.sha });
      done += 1;
      if (done % 10 === 0 || done === files.length) console.log(`  已上传 ${done}/${files.length}`);
    }
  };
  await Promise.all(Array.from({ length: 5 }, worker));

  const tree = await api(`/repos/${REPO}/git/trees`, {
    method: 'POST',
    body: JSON.stringify({ tree: treeItems }),
  });

  const commit = await api(`/repos/${REPO}/git/commits`, {
    method: 'POST',
    body: JSON.stringify({
      message: 'Update site: blue-white theme, hero video, background music, SEO meta & sitemap',
      tree: tree.sha,
      parents: [parentSha],
    }),
  });

  await api(`/repos/${REPO}/git/refs/heads/${branch}`, {
    method: 'PATCH',
    body: JSON.stringify({ sha: commit.sha, force: false }),
  });

  console.log(`已提交：${commit.sha.slice(0, 7)}`);
  console.log('等待 GitHub Pages 构建…');

  for (let i = 0; i < 30; i += 1) {
    await new Promise((r) => setTimeout(r, 6000));
    const builds = await api(`/repos/${REPO}/pages/builds`).catch(() => null);
    if (builds && builds[0]) {
      console.log(`  构建状态：${builds[0].status}`);
      if (builds[0].status === 'built') break;
      if (builds[0].status === 'errored') throw new Error('Pages 构建失败');
    }
  }

  console.log('完成：https://youmaozhenpin.github.io/');
};

main().catch((err) => {
  console.error('部署失败：', err.message);
  process.exit(1);
});