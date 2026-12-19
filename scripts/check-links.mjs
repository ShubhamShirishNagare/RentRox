#!/usr/bin/env node
/**
 * Crawls dist/ HTML files, extracts internal links (href/src/action),
 * and reports links that do not resolve to a built page or asset.
 * Also reports pages not linked from anywhere (orphans).
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE = 'https://www.rentroxitsolutions.com';

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const assetSet = new Set(files.map((f) => '/' + path.relative(dist, f).replace(/\\/g, '/')));

function urlToFile(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  if (p === '/' || p === '') return '/index.html';
  if (p === '/404' || p === '/404/') return '/404.html';
  if (p.endsWith('/')) p += 'index.html';
  if (!p.includes('.')) p += '/index.html';
  return p;
}

function resolveTarget(href, fromFile) {
  if (!href) return null;
  if (/^(https?:|mailto:|tel:|javascript:|data:|#)/i.test(href)) {
    if (href.startsWith(SITE)) return href.slice(SITE.length) || '/';
    return null; // external or non-page
  }
  if (href.startsWith('/')) return href;
  // relative
  const fromDir = path.dirname(path.relative(dist, fromFile).replace(/\\/g, '/'));
  const joined = path.posix.join('/' + fromDir, href);
  return joined;
}

const broken = [];
const linkedFrom = new Map(); // target url -> Set of source pages
const allPages = new Set(htmlFiles.map((f) => {
  const rel = path.relative(dist, f).replace(/\\/g, '/');
  return '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '');
}));

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const fromUrl = '/' + path.relative(dist, file).replace(/\\/g, '/').replace(/index\.html$/, '').replace(/\.html$/, '');
  const refs = [...html.matchAll(/(?:href|src|action)="([^"]+)"/g)].map((m) => m[1]);
  for (const href of refs) {
    const target = resolveTarget(href, file);
    if (target === null) continue;
    const filePath = urlToFile(target);
    const exists = assetSet.has(filePath) || existsSync(path.join(dist, filePath));
    if (!exists) {
      broken.push({ from: fromUrl, href, target: filePath });
      continue;
    }
    if (filePath.endsWith('.html') && filePath !== '/404.html') {
      const pageUrl = filePath.replace(/index\.html$/, '').replace(/\.html$/, '') || '/';
      if (!linkedFrom.has(pageUrl)) linkedFrom.set(pageUrl, new Set());
      linkedFrom.get(pageUrl).add(fromUrl);
    }
  }
}

// Orphans: pages with no inbound links (excluding home, 404)
const orphans = [...allPages].filter((p) => {
  const norm = p === '/' ? '/' : p.endsWith('/') ? p : p + '/';
  const key = norm === '/' ? '/' : norm;
  return !linkedFrom.has(key.replace(/\/$/, '') + '/') && !linkedFrom.has(key) && norm !== '/';
});

console.log(`Crawled ${htmlFiles.length} HTML pages, ${files.length} total files.`);
if (broken.length) {
  console.log('\nBROKEN INTERNAL LINKS:');
  for (const b of broken) console.log(`  ${b.from} -> ${b.href} (resolved: ${b.target})`);
} else {
  console.log('\nNo broken internal links.');
}
if (orphans.length) {
  console.log('\nPOSSIBLE ORPHANS (no inbound links found):');
  orphans.forEach((o) => console.log(`  ${o}`));
} else {
  console.log('No orphan pages.');
}
process.exit(broken.length ? 1 : 0);
