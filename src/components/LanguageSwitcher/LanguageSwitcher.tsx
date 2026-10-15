import type { ReactElement } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Lang } from '@/types/pool';
import styles from './LanguageSwitcher.module.css';

const SpainFlag = () => (
  <svg viewBox="0 0 30 20" aria-hidden="true">
    <rect width="30" height="20" fill="#c60b1e" />
    <rect y="5" width="30" height="10" fill="#ffc400" />
  </svg>
);

const UkFlag = () => (
  <svg viewBox="0 0 60 40" aria-hidden="true">
    <rect width="60" height="40" fill="#012169" />
    <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
    <path d="M0 0 60 40M60 0 0 40" stroke="#c8102e" strokeWidth="3" />
    <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
    <path d="M30 0v40M0 20h60" stroke="#c8102e" strokeWidth="8" />
  </svg>
);

const OPTIONS: { lang: Lang; label: string; Flag: () => ReactElement }[] = [
  { lang: 'es', label: 'Español', Flag: SpainFlag },
  { lang: 'en', label: 'English', Flag: UkFlag },
];

export const LanguageSwitcher = () => {
  const { lang, setLang, t } = useLanguage();
  return (
    <div className={styles.group} role="group" aria-label={t.langLabel}>
      {OPTIONS.map(({ lang: l, label, Flag }) => (
        <button
          key={l}
          type="button"
          className={styles.btn}
          aria-pressed={lang === l}
          aria-label={label}
          title={label}
          onClick={() => setLang(l)}
        >
          <Flag />
        </button>
      ))}
    </div>
  );
};
