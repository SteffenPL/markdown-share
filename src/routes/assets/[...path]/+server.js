import { readFileSync, statSync } from 'fs';
import { join, extname } from 'path';
import { error } from '@sveltejs/kit';

const CONTENT_DIR = process.env.CONTENT_DIR || 'content';

const MIME = {
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.webp': 'image/webp',
  '.svg':  'image/svg+xml',
  '.pdf':  'application/pdf',
  '.tif':  'image/tiff',
  '.tiff': 'image/tiff',
};

export function GET({ params }) {
  const filePath = join(CONTENT_DIR, params.path);
  try {
    statSync(filePath);
    const data = readFileSync(filePath);
    const ext = extname(filePath).toLowerCase();
    const type = MIME[ext] ?? 'application/octet-stream';
    return new Response(data, { headers: { 'Content-Type': type } });
  } catch {
    throw error(404, 'Asset not found');
  }
}
