#!/usr/bin/env node
/**
 * Crawls dist/ and audits SEO basics per page:
 * title, meta description, H1 count, heading order, canonical, OG tags,
 * JSON-LD types, and approximate word count.
 * Writes SEO_AUDIT.md at the repo root.
 */
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (entry === 'index.html' || entry === '404.html') out.push(full);
  }
  return out;
}

function pagePath(file) {
  const rel = path.relative(dist, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel === '404.html') return '/404';
  return '/' + rel.replace(/index\.html$/, '');
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ');
}

const pages = walk(dist)
  .map((file) => {
    const html = readFileSync(file, 'utf8');
    const url = pagePath(file);

    const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '';
    const desc = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? '';
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/i)?.[1] ?? '';
    const robots = html.match(/<meta name="robots" content="([^"]*)"/i)?.[1] ?? '';
    const ogTitle = html.match(/<meta property="og:title" content="([^"]*)"/i)?.[1] ?? '';
    const ogDesc = html.match(/<meta property="og:description" content="([^"]*)"/i)?.[1] ?? '';
    const ogUrl = html.match(/<meta property="og:url" content="([^"]*)"/i)?.[1] ?? '';

    const h1s = [...html.matchAll(/<h1[\s>]/gi)].length;
    const headings = [...html.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
    let headingOrderOk = true;
    for (let i = 1; i < headings.length; i++) {
      if (headings[i] > headings[i - 1] + 1) headingOrderOk = false;
    }

    const jsonLdTypes = [...html.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map((m) => m[1]);
    const hasProductOffer = /"@type"\s*:\s*"(Product|Offer)"/.test(html);

    const wordCount = stripTags(html).split(/\s+/).filter(Boolean).length;

    const issues = [];
    if (!title) issues.push('missing title');
    else if (title.length < 25 || title.length > 70) issues.push(`title length ${title.length}`);
    if (!desc) issues.push('missing description');
    else if (desc.length < 100 || desc.length > 200) issues.push(`description length ${desc.length}`);
    if (h1s !== 1) issues.push(`${h1s} H1s`);
    if (!headingOrderOk) issues.push('heading order skips a level');
    if (!canonical) issues.push('missing canonical');
    if (!ogTitle || !ogDesc || !ogUrl) issues.push('missing OG tags');
    if (hasProductOffer) issues.push('Product/Offer schema present');
    const hasOrg = jsonLdTypes.includes('Organization');
    const hasService = jsonLdTypes.includes('Service');
    const hasCrumb = html.includes('BreadcrumbList') || jsonLdTypes.includes('BreadcrumbList');
    if (!hasOrg) issues.push('missing Organization schema');
    if (url !== '/' && url !== '/404' && !hasService) issues.push('missing Service schema');
    if (url !== '/' && url !== '/404' && !hasCrumb) issues.push('missing BreadcrumbList');
    const thin = wordCount < 300 && !['/404', '/thank-you/', '/get-a-quote/', '/blog/'].includes(url) && !url.startsWith('/blog/');
    if (thin) issues.push(`thin content (${wordCount} words)`);

    return { url, title, desc, canonical, robots, h1s, wordCount, jsonLdTypes: [...new Set(jsonLdTypes)], issues };
  })
  .sort((a, b) => a.url.localeCompare(b.url));

const lines = [];
lines.push('# SEO Audit');
lines.push('');
lines.push(`Generated: ${new Date().toISOString()} — ${pages.length} pages crawled from \`dist/\`.`);
lines.push('');
lines.push('| Page | Title (chars) | Description (chars) | H1 | Words | Schema | Issues |');
lines.push('| --- | --- | --- | --- | --- | --- | --- |');
for (const p of pages) {
  lines.push(
    `| ${p.url} | ${p.title} (${p.title.length}) | ${p.desc.slice(0, 80)}${p.desc.length > 80 ? '…' : ''} (${p.desc.length}) | ${p.h1s} | ${p.wordCount} | ${p.jsonLdTypes.join(', ')} | ${p.issues.length ? p.issues.join('; ') : '—'} |`,
  );
}
lines.push('');
lines.push('## Pages under 300 words of body text');
const thin = pages.filter((p) => p.wordCount < 300);
if (thin.length === 0) lines.push('None.');
else thin.forEach((p) => lines.push(`- ${p.url} — ${p.wordCount} words`));
lines.push('');
lines.push('## Notes');
lines.push('- Word counts include header, footer, and navigation boilerplate (~350 words), so main content is roughly 150–300 words lower.');
lines.push('- Product/Offer schema must never appear while prices are placeholders.');
lines.push('- Thin pages flagged above should be reviewed for expansion before launch.');

writeFileSync(path.join(root, 'SEO_AUDIT.md'), lines.join('\n') + '\n');
console.log(`Wrote SEO_AUDIT.md — ${pages.length} pages`);
pages.forEach((p) => {
  if (p.issues.length) console.log(`${p.url}: ${p.issues.join('; ')}`);
});
