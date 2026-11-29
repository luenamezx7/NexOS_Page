import { cn } from '@/lib/utils';
import styles from './BrandLogo.module.css';

/**
 * The CrazyFlow lockup (mascot + wordmark), identical in every header and footer.
 * Both artworks are drawn in the SVG itself, so no CSS filter should ever touch them
 * (`data-brand-lockup` opts out of the legacy invert rules).
 */
export function BrandLogo({ surface = 'dark', className }: { surface?: 'dark' | 'auto' | 'page'; className?: string }) {
  return <span className={cn(styles.root, className)} data-surface={surface}>
    {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would flatten it. */}
    <img className={cn(styles.logo, styles.onLight)} src="/crazyflow-header-clara.svg" alt="" width={174} height={34} decoding="async" data-brand-lockup />
    {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG: next/image would flatten it. */}
    <img className={cn(styles.logo, styles.onDark)} src="/crazyflow-header-escura.svg" alt="" width={174} height={34} decoding="async" data-brand-lockup />
  </span>;
}
