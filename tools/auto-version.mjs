#!/usr/bin/env node
/**
 * Smart Semantic Auto-Versioning Engine
 *
 * Calculates semantic version bumps automatically from commit intent
 * (conventional commit prefixes / breaking changes) and staged diff size
 * (files changed + lines added/deleted, excluding lockfiles and ratchets).
 *
 * Modes:
 *   node tools/auto-version.mjs --bump-staged <commitMsgFile>
 *   node tools/auto-version.mjs --info
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = process.cwd();
const PKG_PATH = resolve(ROOT, 'package.json');
const LOCK_PATH = resolve(ROOT, 'package-lock.json');

const IGNORED_FILES = /(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|-ratchet\.json)$/;

function classifyCommit(subject, files, lines) {
  const isBreak = /BREAKING CHANGE|^[a-z]+(\([^)]+\))?!:/i.test(subject);
  const isFeat = /^feat(\([^)]+\))?:/i.test(subject);

  if (isBreak || (files >= 60 && lines >= 5000)) {
    return 'major';
  }
  if ((isFeat && (files >= 3 || lines >= 120)) || files >= 15 || lines >= 800) {
    return 'minor';
  }
  return 'patch';
}

function parseSemver(version) {
  const match = String(version || '0.0.0').match(/^(\d+)\.(\d+)\.(\d+)/);
  if (!match) return { major: 0, minor: 0, patch: 0 };
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
  };
}

function applyBump(semver, bump) {
  if (bump === 'major') {
    return { major: semver.major + 1, minor: 0, patch: 0 };
  }
  if (bump === 'minor') {
    return { major: semver.major, minor: semver.minor + 1, patch: 0 };
  }
  return { major: semver.major, minor: semver.minor, patch: semver.patch + 1 };
}

function formatSemver(semver) {
  return `${semver.major}.${semver.minor}.${semver.patch}`;
}

function updateVersionFiles(pkg, nextVersion) {
  pkg.version = nextVersion;
  writeFileSync(PKG_PATH, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8');

  const filesToStage = ['package.json'];
  if (existsSync(LOCK_PATH)) {
    const lock = JSON.parse(readFileSync(LOCK_PATH, 'utf8'));
    let lockChanged = false;
    if (lock.version !== nextVersion) {
      lock.version = nextVersion;
      lockChanged = true;
    }
    if (lock.packages && lock.packages[''] && lock.packages[''].version !== nextVersion) {
      lock.packages[''].version = nextVersion;
      lockChanged = true;
    }
    if (lockChanged) {
      writeFileSync(LOCK_PATH, `${JSON.stringify(lock, null, 2)}\n`, 'utf8');
      filesToStage.push('package-lock.json');
    }
  }
  return filesToStage;
}

function bumpStaged(msgFilePath) {
  if (process.env.SKIP_AUTO_VERSION === '1') {
    return;
  }

  let subject = '';
  if (msgFilePath) {
    const rawMsg = readFileSync(msgFilePath, 'utf8');
    subject =
      rawMsg
        .split(/\r?\n/)
        .find((line) => line.trim().length > 0 && !line.startsWith('#'))
        ?.trim() || '';
    if (!subject || subject.startsWith('Merge ')) {
      return;
    }
  }

  const pkgDiff = execFileSync('git', ['diff', '--cached', '--', 'package.json'], {
    maxBuffer: 4 * 1024 * 1024,
  }).toString('utf8');
  if (/^\+\s*"version"\s*:/m.test(pkgDiff)) {
    return;
  }

  const numstat = execFileSync('git', ['diff', '--cached', '--numstat'], {
    maxBuffer: 16 * 1024 * 1024,
  }).toString('utf8');

  let files = 0;
  let lines = 0;
  for (const line of numstat.split(/\r?\n/)) {
    if (!/^\d+\t\d+\t/.test(line)) continue;
    const [added, deleted, file] = line.split('\t');
    if (file && !IGNORED_FILES.test(file)) {
      files += 1;
      lines += Number(added) + Number(deleted);
    }
  }

  if (files === 0 && lines === 0) {
    return;
  }

  const pkg = JSON.parse(readFileSync(PKG_PATH, 'utf8'));
  const oldVersion = pkg.version || '1.0.0';
  const bump = classifyCommit(subject, files, lines);
  const nextVersion = formatSemver(applyBump(parseSemver(oldVersion), bump));

  const staged = updateVersionFiles(pkg, nextVersion);
  execFileSync('git', ['add', ...staged]);
  console.log(
    `OK: Auto-version: v${oldVersion} -> v${nextVersion} (${bump}: ${files} dosya, ${lines} satir)`,
  );
}

function showInfo() {
  const pkg = JSON.parse(readFileSync(PKG_PATH, 'utf8'));
  console.log(`v${pkg.version}`);
}

if (process.argv.includes('--bump-staged')) {
  const idx = process.argv.indexOf('--bump-staged');
  bumpStaged(process.argv[idx + 1]);
} else if (process.argv.includes('--info')) {
  showInfo();
} else {
  console.error('Usage: node tools/auto-version.mjs [--bump-staged <msgFile> | --info]');
  process.exit(1);
}
