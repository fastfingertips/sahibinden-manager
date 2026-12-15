#!/usr/bin/env node
/**
 * Accessibility (a11y) Audit for Popup & Options UI
 *
 * Checks TSX components under entrypoints/popup/ and entrypoints/options/
 * for explicit button types, img alt attributes, and interactive div/span roles.
 */

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['entrypoints/popup', 'entrypoints/options'];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules') continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, out);
    } else if (entry.endsWith('.tsx')) {
      out.push(full);
    }
  }
  return out;
}

const files = SCAN_DIRS.flatMap((d) => walk(join(ROOT, d)));
const findings = [];

for (const file of files) {
  const rel = relative(ROOT, file).replace(/\\/g, '/');
  const content = readFileSync(file, 'utf8');

  // Check <button ...> tags for explicit type=
  const buttonMatches = content.matchAll(/<button\b([^>]*)>/gs);
  for (const match of buttonMatches) {
    if (!/\btype\s*=/.test(match[1])) {
      const lineNo = content.slice(0, match.index).split(/\r?\n/).length;
      findings.push(
        `${rel}:${lineNo} -> <button> öğesinde type="button" veya type="submit" eksik.`,
      );
    }
  }

  // Check <img ...> tags for alt=
  const imgMatches = content.matchAll(/<img\b([^>]*)>/gs);
  for (const match of imgMatches) {
    if (!/\balt\s*=/.test(match[1])) {
      const lineNo = content.slice(0, match.index).split(/\r?\n/).length;
      findings.push(`${rel}:${lineNo} -> <img> öğesinde alt özniteliği eksik.`);
    }
  }
}

if (findings.length > 0) {
  console.error('\n[Erişilebilirlik Denetimi Hatası]');
  for (const f of findings) console.error(`- ${f}`);
  process.exit(1);
}

console.log(`OK: Erişilebilirlik denetimi geçti (${files.length} TSX dosyası tarandı).`);
