import type { Pool } from '@/types/pool';
import { useLanguage } from '@/i18n/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';
import { DayNav } from '@/components/DayNav/DayNav';
import styles from './Header.module.css';

export const Header = ({ pools }: { pools: readonly Pool[] }) => {
  const { t } = useLanguage();
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#ubicacion" aria-label={t.brandAria}>
          <img
            className={styles.logo}
            src={`${import.meta.env.BASE_URL}logo.jpg`}
            alt=""
            width={44}
            height={44}
          />
          <span className={styles.brandText}>
            <span>CLUB DE RAQUETA</span>
            <span className={styles.accent}>BENALMÁDENA</span>
          </span>
        </a>
        <DayNav pools={pools} className={styles.nav} />
        <LanguageSwitcher />
      </div>
    </header>
  );
};
