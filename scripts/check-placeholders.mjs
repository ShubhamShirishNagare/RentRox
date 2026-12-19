import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const TARGET_DIRS = ['dist', path.join('src', 'data')];
const NEEDLE = '[[';

const BINARY_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.gif',
  '.ico',
  '.woff',
  '.woff2',
  '.ttf',
  '.otf',
  '.eot',
  '.pdf',
  '.zip',
  '.mp4',
  '.webm',
]);

async function exists(targetPath) {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function collectFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (!BINARY_EXTENSIONS.has(ext)) {
        files.push(fullPath);
      }
    }
  }

  return files;
}

async function main() {
  const findings = [];
  let scannedDirs = 0;

  for (const relDir of TARGET_DIRS) {
    const absDir = path.join(ROOT_DIR, relDir);
    if (!(await exists(absDir))) {
      console.warn(`Warning: directory not found, skipping: ${relDir}`);
      continue;
    }

    scannedDirs += 1;
    const files = await collectFiles(absDir);

    for (const filePath of files) {
      const content = await readFile(filePath, 'utf8');
      const lines = content.split(/\r?\n/);

      for (let i = 0; i < lines.length; i += 1) {
        if (lines[i].includes(NEEDLE)) {
          const relFile = path.relative(ROOT_DIR, filePath).replaceAll('\\', '/');
          findings.push({
            file: relFile,
            line: i + 1,
            text: lines[i].trim(),
          });
        }
      }
    }
  }

  if (scannedDirs === 0) {
    console.error('No target directories found to scan.');
    process.exit(1);
  }

  if (findings.length > 0) {
    console.error(`Found ${findings.length} placeholder occurrence(s) containing "${NEEDLE}":\n`);
    for (const item of findings) {
      console.error(`  ${item.file}:${item.line}  ${item.text}`);
    }
    process.exit(1);
  }

  console.log(`No "${NEEDLE}" placeholders found in: ${TARGET_DIRS.join(', ')}`);
}

main().catch((error) => {
  console.error('Placeholder check failed:', error);
  process.exit(1);
});
