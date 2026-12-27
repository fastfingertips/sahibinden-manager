#!/usr/bin/env node
/**
 * Security Audit for Sahibinden Manager
 *
 * Scans runtime TypeScript/TSX files under entrypoints/ and utils/ for
 * dangerous patterns (eval, new Function, dangerouslySetInnerHTML,
 * insecure http:// links, and unexpected network calls).
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['entrypoints', 'utils'];
const ALLOWED_FETCH_FILES = new Set([
  'entrypoints/content/loadAllPages.ts',
  'utils/releaseCheck.ts',
  'utils/currencyConverter.ts',
  'entrypoints/content/quickPreview.ts',
]);

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === '.output') continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, out);
    } else if (/\.(ts|tsx)$/.test(entry) && !/\.test\.(ts|tsx)$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

const files = SCAN_DIRS.flatMap((d) => walk(join(ROOT, d)));
const findings = [];

for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    if (/\beval\s*\(/.test(line) || /\bnew\s+Function\s*\(/.test(line)) {
      findings.push(`${rel}:${lineNo} -> Dinamik kod çalıştırma (eval/Function) yasaktır.`);
    }
    if (/dangerouslySetInnerHTML/.test(line)) {
      findings.push(`${rel}:${lineNo} -> dangerouslySetInnerHTML kullanımı yasaktır.`);
    }
    if (/http:\/\/(?!localhost\b|127\.0\.0\.1\b)/i.test(line)) {
      findings.push(`${rel}:${lineNo} -> Güvensiz http:// bağlantısı tespit edildi.`);
    }
    if (
      (/\bfetch\s*\(/.test(line) || /\bXMLHttpRequest\b/.test(line)) &&
      !ALLOWED_FETCH_FILES.has(rel)
    ) {
      findings.push(`${rel}:${lineNo} -> İzin verilmeyen ağ isteği (fetch/XHR).`);
    }
  });
}

if (findings.length > 0) {
  console.error('\n[Güvenlik Denetimi Hatası]');
  for (const f of findings) console.error(`- ${f}`);
  process.exit(1);
}

console.log(`OK: Güvenlik denetimi geçti (${files.length} dosya tarandı).`);
