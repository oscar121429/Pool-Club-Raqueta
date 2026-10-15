import { MAPS_EMBED_URL, MAPS_URL, SITE } from '@/config/site';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './Location.module.css';

const PinIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
  </svg>
);

export const Location = () => {
  const { t } = useLanguage();
  const { name, street, city } = SITE.address;
  return (
    <section id="ubicacion" className={styles.section} aria-labelledby="location-title">
      <div className={styles.info}>
        <p className={styles.kicker}>{t.locationKicker}</p>
        <h2 id="location-title" className={styles.title}>
          {t.locationTitle}
        </h2>
        <p className={styles.subtitle}>{t.locationSubtitle}</p>

        <address className={styles.address}>
          <span className={styles.pin}>
            <PinIcon />
          </span>
          <span>
            <strong>{name}</strong>
            <br />
            {street}
            <br />
            {city}
          </span>
        </address>

        <a className={styles.cta} href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          {t.directions}
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className={styles.map}>
        <iframe
          title={t.mapTitle}
          src={MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          allowFullScreen
        />
      </div>
    </section>
  );
};
