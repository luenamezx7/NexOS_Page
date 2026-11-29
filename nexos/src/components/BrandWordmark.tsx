import { cn } from '@/lib/utils';
import styles from './BrandWordmark.module.css';

/** The same logo face and CTA-pink accent in the intro and closing scene. */
export function BrandWordmark({ as: Tag = 'span', animated = false, registered = false, staticHeading = false, className }: { as?: 'span' | 'h2'; animated?: boolean; registered?: boolean; staticHeading?: boolean; className?: string }) {
  return <Tag data-heading-static={staticHeading || undefined} className={cn(styles.wordmark, animated && styles.animated, className)}>crazy<span className={styles.way} data-brand-way>flow</span>{registered && <sup className={styles.registered} data-brand-registered aria-hidden="true">®</sup>}</Tag>;
}
