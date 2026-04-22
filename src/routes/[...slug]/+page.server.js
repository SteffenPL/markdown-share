import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { error } from '@sveltejs/kit';
import { marked } from 'marked';

const CONTENT_DIR = process.env.CONTENT_DIR || 'content';

export function load({ params }) {
  const slug = params.slug;

  if (!slug.endsWith('.md')) {
    throw error(404, 'Not found');
  }

  const filePath = join(CONTENT_DIR, slug);
  let raw;
  try {
    raw = readFileSync(filePath, 'utf-8');
  } catch {
    throw error(404, `File not found: ${slug}`);
  }

  // Base directory within content/, for resolving relative paths
  const baseDir = dirname(slug).replace(/^\./, '');

  let html = marked.parse(raw);

  // Rewrite relative image srcs → /assets/<baseDir>/path
  html = html.replace(/src="(?!https?:\/\/|\/)([^"]+)"/g, (_, p) => {
    const asset = baseDir ? `${baseDir}/${p}` : p;
    return `src="/assets/${asset}"`;
  });

  // Rewrite relative .md links → /<baseDir>/file.md (stays in-app)
  html = html.replace(/href="(?!https?:\/\/|\/)([^"]*\.md)"/g, (_, p) => {
    const linked = baseDir ? `/${baseDir}/${p}` : `/${p}`;
    return `href="${linked}"`;
  });

  const title = slug.replace(/\.md$/, '').split('/').pop();
  return { html, title, slug };
}
