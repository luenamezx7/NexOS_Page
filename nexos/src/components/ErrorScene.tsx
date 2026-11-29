'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { Mascot } from './Mascot';
import { PageFooter, PageHeader } from './PageChrome';
import { useLocale } from '@/lib/locale';
import styles from './StatusScene.module.css';

/** 500: the mascot glitches inside the zero; touch or hover calms it down. */
export function ErrorScene({ digest, onRetry }: { digest?: string; onRetry: () => void }) {
  const { t } = useLocale();
  const [calm, setCalm] = useState(false);

  return (
    <div className="interior-page">
      <PageHeader />
      <main className={`page-narrow ${styles.scene}`} id="main-content">
        <div className={styles.numbers} aria-hidden="true">
          <span className={styles.digit}>5</span>
          <button type="button" className={styles.zero} tabIndex={-1}
            onPointerEnter={() => setCalm(true)} onPointerLeave={() => setCalm(false)}
            onPointerDown={() => setCalm(value => !value)}>
            <Mascot state={calm ? 'pensando' : 'crazy'} size={150} />
          </button>
          <span className={styles.digit}>0</span>
        </div>
        <p className={styles.kicker}>CrazyFlow / 500</p>
        <h1 className={styles.title}>{t('Algo saiu do eixo.')}</h1>
        <p className={styles.lead} role="alert">{t('Tivemos um problema ao carregar esta página. Tente de novo; se continuar, fale com a gente.')}</p>
        {digest && <p className={styles.path}><span>{t('Código do erro')}</span> <code>{digest}</code></p>}
        <div className={styles.actions}>
          <button type="button" className="btn-primary-nex" onClick={onRetry}><RotateCcw size={16} aria-hidden="true" /> {t('Tentar novamente')}</button>
          <Link href="/" className="page-text-link">{t('Voltar ao site')}</Link>
          <a href="mailto:nexosperformance@gmail.com" className="page-text-link">{t('Falar com a CrazyFlow')} <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
