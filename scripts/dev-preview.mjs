import { spawnSync } from 'node:child_process';

// Xem thử tại máy: domain gốc, bật tiếng Anh và hiện cả bài đang chờ biên tập.
const env = {
  ...process.env,
  DOCS_SITE: 'http://localhost:4321',
  DOCS_BASE: '/',
  DOCS_NOINDEX: '1',
  DOCS_EN_ENABLED: '1',
  DOCS_PREVIEW: '1',
};

for (const script of ['build', 'preview']) {
  const { status } = spawnSync(`npm run ${script}`, { stdio: 'inherit', shell: true, env });
  if (status !== 0) process.exit(status ?? 1);
}
