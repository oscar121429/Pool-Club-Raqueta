import { SITE } from '@/config/site';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './Hero.module.css';

export const Hero = ({ count }: { count: number }) => {
  const { t } = useLanguage();
  return (
    <section id="top" className={styles.hero}>
      <p className={styles.kicker}>{t.heroKicker}</p>
      <h1 className={styles.title}>{t.heroTitle}</h1>
      <p className={styles.subtitle}>{t.heroSubtitle}</p>
      <div className={styles.meta}>
        <span className={styles.count}>{t.weeklyPools(count)}</span>
        <span className={styles.count}>
          {SITE.priceEur} € {t.pricePerPlayer} · {t.priceIncludes.toLowerCase()}
        </span>
        <a className={styles.cta} href="#pools">
          {t.heroCta}
          <span aria-hidden="true"> ↓</span>
        </a>
      </div>
    </section>
  );
};
