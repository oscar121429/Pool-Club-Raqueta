import type { Pool, Weekday } from '@/types/pool';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './DayNav.module.css';

interface Props {
  pools: readonly Pool[];
  className?: string;
}

export const DayNav = ({ pools, className }: Props) => {
  const { t } = useLanguage();

  const firstPoolByDay = new Map<Weekday, Pool>();
  for (const pool of pools) if (!firstPoolByDay.has(pool.day)) firstPoolByDay.set(pool.day, pool);

  return (
    <nav className={`${styles.nav} ${className ?? ''}`} aria-label={t.heroTitle}>
      <ul className={styles.list}>
        {[...firstPoolByDay].map(([day, pool]) => (
          <li key={day}>
            <a className={styles.chip} href={`#${pool.id}`}>
              <span className={styles.short}>{t.daysShort[day]}</span>
              <span className={styles.full}>{t.days[day]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
