import type { Localized, PoolMedia as PoolMediaData } from '@/types/pool';
import { useLanguage } from '@/i18n/LanguageContext';
import styles from './PoolCard.module.css';

interface Props {
  media: PoolMediaData;
  priority?: boolean;
}

/**
 * Único punto que conoce el tipo de medio. En V2 aquí se renderizará
 * <video poster={image.src}> cuando exista media.video.
 */
export const PoolMedia = ({ media, priority = false }: Props) => {
  const { lang } = useLanguage();
  const { image } = media;
  const alt = (image.alt as Localized)[lang];
  return (
    <img
      className={styles.media}
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      style={image.focalPoint ? { objectPosition: image.focalPoint } : undefined}
    />
  );
};
