import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = 'force-static';

/** Stable URL for the brand mark (header-less uses, crawlers, old links): the blinking mascot, dark body. */
export async function GET() {
  const svg = await readFile(join(process.cwd(), 'public', 'mascote', 'piscando-clara.svg'), 'utf8');
  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
}
