export type Lang = 'es' | 'en';
export type Localized = Record<Lang, string>;

export type Weekday = 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
export type Category = 'male' | 'female' | 'mixed' | 'open';
export type Level = '5' | '4' | '4high' | '3';

export interface PoolMedia {
  image: {
    src: string;
    alt: Localized;
    width: number;
    height: number;
    /** CSS object-position para controlar el recorte */
    focalPoint?: string;
  };
  /** Reservado para V2 */
  video?: { src: string; poster?: string };
}

export interface Pool {
  id: string;
  day: Weekday;
  startTime: string; // 'HH:mm'
  endTime: string; // 'HH:mm'
  category: Category;
  levels: readonly Level[];
  /** Si se define, se muestra el precio; si no, se oculta */
  priceEur?: number;
  highlight?: 'top-level';
  description: Localized;
  media: PoolMedia;
  active: boolean;
}
