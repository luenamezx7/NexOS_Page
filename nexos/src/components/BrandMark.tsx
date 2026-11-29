import Image from 'next/image';
import styles from './BrandMark.module.css';

export function BrandMark({ registered = false }: { registered?: boolean } = {}) {
  return <span className={styles.mark}>
    <span className={styles.lockup} aria-hidden="true">
      <Image src="/logo-ghost.svg" alt="" width={64} height={64} className={styles.mascot} unoptimized />
      <span className={styles.wordmark} data-wordmark="crazy">crazy</span><span className={styles.way} data-brand-way>flow<svg className={styles.swoosh} viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M2 9 C 20 0, 34 0, 50 7 S 82 14, 98 3" pathLength="1" vectorEffect="non-scaling-stroke" /></svg></span>
      {registered && <sup className={styles.registered} data-brand-registered aria-hidden="true">®</sup>}
    </span>
  </span>;
}
