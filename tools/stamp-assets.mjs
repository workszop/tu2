// Adds a content hash to every link to a file in assets/ (css, js, images, PDFs):
// assets/css/style.css -> assets/css/style.css?v=1a2b3c4d
// A changed file gets a new address, so a browser can never show its old cached copy.
// Run after changing anything in assets/: node tools/stamp-assets.mjs
// Run with --check to only report links that are out of date (exit code 1).
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules', 'assets', 'tools', 'ux-audit', 'mockups', 'scratch', 'plans', 'superpowers']);
const check = process.argv.includes('--check');

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return SKIP_DIRS.has(name) ? [] : htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

const hashes = new Map();
function hashOf(assetPath) {
  if (!hashes.has(assetPath)) {
    const file = join(ROOT, assetPath);
    hashes.set(assetPath, existsSync(file) ? createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8) : null);
  }
  return hashes.get(assetPath);
}

// Fonts are left alone: the stylesheet loads them by their plain address, and a
// stamped preload link would make the browser download each font twice.
const LINK = /((?:\.\.\/)*|\/)(assets\/(?!fonts\/)[A-Za-z0-9_./-]+\.[A-Za-z0-9]+)(\?v=[0-9a-f]+)?(?=["'])/g;

const stale = [];
function stamp(file) {
  const before = readFileSync(file, 'utf8');
  const after = before.replace(LINK, (match, prefix, assetPath) => {
    const hash = hashOf(assetPath);
    if (!hash) throw new Error(`${relative(ROOT, file)}: links to a missing file ${assetPath}`);
    return `${prefix}${assetPath}?v=${hash}`;
  });
  if (after === before) return;
  stale.push(relative(ROOT, file));
  if (!check) {
    writeFileSync(file, after);
    hashes.delete(relative(ROOT, file)); // its own hash changed
  }
}

// i18n.js first: it holds asset links of its own, and the pages link to it by hash.
stamp(join(ROOT, 'assets/js/i18n.js'));
htmlFiles(ROOT).forEach(stamp);

if (check && stale.length) {
  console.error('asset links out of date in: ' + stale.join(', ') + '\nrun: node tools/stamp-assets.mjs');
  process.exit(1);
}
console.log(stale.length ? `stamped ${stale.length} file(s): ${stale.join(', ')}` : 'asset links up to date');
