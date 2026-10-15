import type { CSSProperties } from 'react';
import type { Pool } from '@/types/pool';
import { useLanguage } from '@/i18n/LanguageContext';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import { PoolMedia } from './PoolMedia';
import styles from './PoolCard.module.css';

const ACCENT: Record<Pool['category'], string> = {
  male: 'var(--c-male)',
  female: 'var(--c-female)',
  mixed: 'var(--c-mixed)',
  open: 'var(--c-open)',
};

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.94L2 22l5.2-1.5A9.94 9.94 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.08.89.9-3-.2-.31a8.1 8.1 0 1 1 6.8 3.73Zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-1.95-1.2 7.3 7.3 0 0 1-1.35-1.68c-.14-.24 0-.37.1-.49.1-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.32-.75-1.8-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
  </svg>
);

export const PoolCard = ({ pool, priority = false }: { pool: Pool; priority?: boolean }) => {
  const { t, lang } = useLanguage();
  const day = t.days[pool.day];
  const category = t.categories[pool.category];
  const levelText = pool.levels.map((l) => t.levels[l]).join(t.levelsJoin);

  const href = buildWhatsAppUrl(
    t.whatsappMessage({ day, start: pool.startTime, end: pool.endTime, category, level: levelText }),
  );

  return (
    <article
      id={pool.id}
      className={styles.card}
      data-highlight={pool.highlight}
      style={{ '--accent': ACCENT[pool.category] } as CSSProperties}
    >
      <PoolMedia media={pool.media} priority={priority} />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.top}>
        <span className={styles.tag}>{category}</span>
        {pool.highlight === 'top-level' && <span className={styles.star}>★ {t.topLevel}</span>}
      </div>

      <div className={styles.content}>
        <h2 className={styles.day}>{day}</h2>
        <p className={styles.time}>
          <time>{pool.startTime}</time>
          <span> – </span>
          <time>{pool.endTime}</time>
        </p>

        <div className={styles.chips}>
          <span className={styles.level}>
            {t.level} <strong>{levelText}</strong>
          </span>
        </div>

        {pool.priceEur !== undefined && (
          <p className={styles.price} aria-label={t.priceLabel(pool.priceEur)}>
            <span className={styles.amount} aria-hidden="true">
              {pool.priceEur}
              <span className={styles.currency}>€</span>
            </span>
            <span className={styles.priceText} aria-hidden="true">
              <strong>{t.pricePerPlayer}</strong>
              <small>+ {t.priceIncludes.toLowerCase()}</small>
            </span>
          </p>
        )}

        <p className={styles.desc}>{pool.description[lang]}</p>

        <a
          className={styles.cta}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.reserveAria(day, pool.startTime)}
        >
          <WhatsAppIcon />
          {t.reserve}
        </a>
      </div>
    </article>
  );
};
