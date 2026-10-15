import { SITE } from '@/config/site';
import { useLanguage } from '@/i18n/LanguageContext';
import { buildWhatsAppUrl } from '@/utils/whatsapp';
import styles from './Footer.module.css';

export const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.name}>{SITE.clubName}</p>
          <p className={styles.text}>{t.footerText}</p>
          <p className={styles.text}>
            {SITE.address.street}, {SITE.address.city}
          </p>
        </div>
        <div className={styles.actions}>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            {t.footerContact} · {SITE.phoneDisplay}
          </a>
          <a href="#top">{t.backToTop} ↑</a>
        </div>
      </div>
    </footer>
  );
};
