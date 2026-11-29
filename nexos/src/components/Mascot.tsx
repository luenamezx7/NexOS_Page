import { cn } from '@/lib/utils';
import styles from './Mascot.module.css';

export const MASCOT_STATES = ['parado', 'piscando', 'feliz', 'pensando', 'dormindo', 'carregando', 'crazy', 'flow'] as const;
export type MascotState = (typeof MASCOT_STATES)[number];

/** Artwork aspect ratio (viewBox 660 x 760). */
const RATIO = 760 / 660;

/**
 * The CrazyFlow mascot in one of its animated states. `clara` artwork (dark body) is shown on light
 * themes and `escura` (cream body) when `.dark` is active, so no filter tricks are needed.
 */
export function Mascot({ state = 'parado', size = 96, className, label }: { state?: MascotState; size?: number; className?: string; label?: string }) {
  const alt = label ?? '';
  return <span className={cn(styles.mascot, className)} data-mascot={state} style={{ width: size, height: Math.round(size * RATIO) }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would flatten it. */}
    <img className={styles.onLight} src={`/mascote/${state}-clara.svg`} alt={alt} width={size} height={Math.round(size * RATIO)} decoding="async" />
    {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would flatten it. */}
    <img className={styles.onDark} src={`/mascote/${state}-escura.svg`} alt={alt} width={size} height={Math.round(size * RATIO)} decoding="async" loading="lazy" />
  </span>;
}
