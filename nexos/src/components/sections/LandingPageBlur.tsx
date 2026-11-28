'use client';

import GradualBlur from '../ui/GradualBlur';
import { usePresentationActive } from '@/lib/use-presentation-active';

/** A narrow, persistent viewport edge. No scroll listeners or hit targets. */
export function LandingPageBlur() {
  const entryOpen = usePresentationActive();
  if (entryOpen) return null;
  return <GradualBlur target="page" position="bottom" height="clamp(80px, 13svh, 128px)"
    // Eight bands ramping to ~26px over a taller edge: strong, but still gradual.
    strength={2.2} layers={8} curve="ease-in" exponential={false}
    zIndex={35} className="landing-edge-blur" />;
}
