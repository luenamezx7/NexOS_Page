import Image from 'next/image';
import landscape from '../../images/vv2tech.jpg';
import styles from './HeroBackground.module.css';

export function HeroBackground() {
  return <div className={styles.background} data-hero-background aria-hidden="true">
    {/* Cover crops this wide image inside a tall card, so ask for more than the viewport width. */}
    <Image src={landscape} alt="" fill preload sizes="(max-width: 767px) 400vw, 125vw" className={styles.image} />
    <div className={styles.shade} />
  </div>;
}
