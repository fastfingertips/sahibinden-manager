import { execFileSync } from 'node:child_process';

execFileSync('npx', ['wxt', 'build'], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, VITE_SM_QA: 'true' },
});
