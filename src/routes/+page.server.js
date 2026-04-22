import { readdirSync, statSync } from 'fs';
import { join } from 'path';

const CONTENT_DIR = process.env.CONTENT_DIR || 'content';

function collectFiles(dir, base = '') {
  const results = [];
  try {
    for (const name of readdirSync(dir).sort()) {
      const full = join(dir, name);
      const rel = base ? `${base}/${name}` : name;
      if (statSync(full).isDirectory()) {
        results.push(...collectFiles(full, rel));
      } else if (name.endsWith('.md')) {
        results.push(rel);
      }
    }
  } catch {}
  return results;
}

export function load() {
  return { files: collectFiles(CONTENT_DIR) };
}
