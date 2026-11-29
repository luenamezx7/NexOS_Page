import { ArrowLeft, KeyRound, ShieldCheck, UserRound } from 'lucide-react';
import Link from 'next/link';
import { BrandLogo } from '../BrandLogo';
import styles from './LoginForm.module.css';
import { PageHeader } from '../PageChrome';
import { ScrollReveal } from '../ScrollReveal';

export function AuthHeader({ accountOnly = false }: { accountOnly?: boolean }) {
  return <PageHeader accountOnly={accountOnly} />;
}

/** Login identity stays in normal flow, without the site's navigation bar. */
export function AuthIdentity() {
  return <div className={styles.identity} data-auth-identity>
    <Link href="/" aria-label="CrazyFlow — página inicial" className={styles.identityBrand}><BrandLogo surface="auto" /></Link>
    <Link href="/" className={styles.identityBack}><ArrowLeft size={16} aria-hidden="true" /><span>Voltar ao site</span></Link>
  </div>;
}

export function AuthStory({ recovery = false }: { recovery?: boolean }) {
  return <aside className={styles.story} aria-label={recovery ? 'Recuperação de acesso CrazyFlow' : 'Sua conta CrazyFlow'}>
    <p className={styles.storyLabel}>CrazyFlow / {recovery ? 'recuperação' : 'seu espaço digital'}</p>
    <ScrollReveal as="h2" preset="title" className={styles.storyHeading}>{recovery ? 'Recupere o acesso.' : 'Seu espaço.'}<br /><span className="brand-heading">{recovery ? 'Siga em frente.' : 'Seu acesso.'}</span></ScrollReveal>
    <ScrollReveal as="p" delay={.08} className={styles.storyDescription}>{recovery ? 'Defina uma nova senha e volte a acessar sua conta com segurança.' : 'Entre na sua conta para atualizar seus dados e gerenciar a segurança do seu acesso.'}</ScrollReveal>
    <ul className={styles.storyFeatures}>
      <li><ShieldCheck size={17} aria-hidden="true" /><span>Acesso protegido</span></li>
      <li><UserRound size={17} aria-hidden="true" /><span>Seus dados</span></li>
      <li><KeyRound size={17} aria-hidden="true" /><span>Segurança da conta</span></li>
    </ul>
  </aside>;
}
