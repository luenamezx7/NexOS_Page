import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE_PALETTE } from '@/lib/brand-palette';

export const dynamic = 'force-static';

export async function GET() {
  // Rasterize the ghost in the pink/charcoal palette for a square favicon.
  // Google Search needs a square raster favicon at a stable, crawlable URL.
  const svg = (await readFile(join(process.cwd(), 'public', 'mascote', 'parado-clara.svg'), 'utf8'))
    .replace('fill="#0B0B0C"', `fill="${SITE_PALETTE.cta}"`);

  return new ImageResponse(
    (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: `radial-gradient(circle at 75% 15%, ${SITE_PALETTE.border}, ${SITE_PALETTE.surface} 65%)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders the embedded SVG server-side. */}
        <img src={`data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`} width={192} height={192} alt="" />
      </div>
    ),
    { width: 192, height: 192, headers: { 'Cache-Control': 'public, max-age=86400' } },
  );
}
