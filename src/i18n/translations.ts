import type { Category, Lang, Level, Weekday } from '@/types/pool';

interface Dictionary {
  metaTitle: string;
  metaDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  weeklyPools: (n: number) => string;
  reserve: string;
  topLevel: string;
  level: string;
  levelsJoin: string;
  pricePerPlayer: string;
  priceIncludes: string;
  priceLabel: (price: number) => string;
  locationKicker: string;
  locationTitle: string;
  locationSubtitle: string;
  directions: string;
  mapTitle: string;
  brandAria: string;
  footerText: string;
  footerContact: string;
  backToTop: string;
  skip: string;
  langLabel: string;
  days: Record<Weekday, string>;
  daysShort: Record<Weekday, string>;
  categories: Record<Category, string>;
  levels: Record<Level, string>;
  whatsappMessage: (p: { day: string; start: string; end: string; category: string; level: string }) => string;
  reserveAria: (day: string, start: string) => string;
}

export const translations: Record<Lang, Dictionary> = {
  es: {
    metaTitle: 'Pools de pádel · Club de Raqueta Benalmádena',
    metaDescription:
      'Consulta las Pools de pádel semanales del Club de Raqueta Benalmádena: días, horarios y niveles. Reserva por WhatsApp.',
    heroKicker: 'Club de Raqueta Benalmádena',
    heroTitle: 'Las Pools de la semana',
    heroSubtitle: 'Elige tu día, tu nivel y juega. Reserva tu plaza en un toque por WhatsApp.',
    heroCta: 'Ver Pools',
    weeklyPools: (n) => `${n} Pools cada semana`,
    reserve: 'Reservar por WhatsApp',
    topLevel: 'Máximo nivel del club',
    level: 'Nivel',
    levelsJoin: ' y ',
    pricePerPlayer: 'por persona',
    priceIncludes: 'Consumición incluida',
    priceLabel: (p) => `${p} € por persona, consumición incluida`,
    locationKicker: 'Dónde jugamos',
    locationTitle: 'Cómo llegar',
    locationSubtitle: 'Te esperamos en las pistas del club. Toca el botón y abre la ruta en tu app de mapas.',
    directions: 'Cómo llegar',
    mapTitle: 'Mapa con la ubicación del Club de Raqueta de Benalmádena',
    brandAria: 'Club de Raqueta Benalmádena: ir a la ubicación',
    footerText: 'Pools de pádel semanales',
    footerContact: 'Más información',
    backToTop: 'Volver arriba',
    skip: 'Saltar al contenido',
    langLabel: 'Idioma',
    days: {
      wednesday: 'Miércoles',
      thursday: 'Jueves',
      friday: 'Viernes',
      saturday: 'Sábado',
      sunday: 'Domingo',
    },
    daysShort: { wednesday: 'Mié', thursday: 'Jue', friday: 'Vie', saturday: 'Sáb', sunday: 'Dom' },
    categories: { male: 'Pool masculina', female: 'Pool femenina', mixed: 'Pool mixta', open: 'Pool femenina y masculina' },
    levels: { '5': '5ª', '4': '4ª', '4high': '4ª alta', '3': '3ª' },
    whatsappMessage: ({ day, start, end, category, level }) =>
      `Hola, me interesa la ${category.toLowerCase()} del ${day.toLowerCase()} de ${start} a ${end} (nivel ${level}). ¿Hay plazas disponibles?`,
    reserveAria: (day, start) => `Reservar la Pool del ${day} a las ${start} por WhatsApp`,
  },
  en: {
    metaTitle: 'Padel Pools · Club de Raqueta Benalmádena',
    metaDescription:
      'Check the weekly padel Pools at Club de Raqueta Benalmádena: days, times and levels. Book via WhatsApp.',
    heroKicker: 'Club de Raqueta Benalmádena',
    heroTitle: 'This week’s Pools',
    heroSubtitle: 'Pick your day, your level and play. Book your spot in one tap on WhatsApp.',
    heroCta: 'See Pools',
    weeklyPools: (n) => `${n} Pools every week`,
    reserve: 'Book on WhatsApp',
    topLevel: 'Club’s highest level',
    level: 'Level',
    levelsJoin: ' & ',
    pricePerPlayer: 'per person',
    priceIncludes: 'Drink included',
    priceLabel: (p) => `€${p} per person, drink included`,
    locationKicker: 'Where we play',
    locationTitle: 'Getting here',
    locationSubtitle: 'We’ll see you on the club’s courts. Tap the button to open the route in your maps app.',
    directions: 'Get directions',
    mapTitle: 'Map showing the location of Club de Raqueta de Benalmádena',
    brandAria: 'Club de Raqueta Benalmádena: go to location',
    footerText: 'Weekly padel Pools',
    footerContact: 'More information',
    backToTop: 'Back to top',
    skip: 'Skip to content',
    langLabel: 'Language',
    days: {
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
    },
    daysShort: { wednesday: 'Wed', thursday: 'Thu', friday: 'Fri', saturday: 'Sat', sunday: 'Sun' },
    categories: { male: 'Men’s Pool', female: 'Women’s Pool', mixed: 'Mixed Pool', open: 'Men’s & Women’s Pool' },
    levels: { '5': '5', '4': '4', '4high': '4 high', '3': '3' },
    whatsappMessage: ({ day, start, end, category, level }) =>
      `Hi, I'm interested in the ${category} on ${day} from ${start} to ${end} (level ${level}). Are there any spots available?`,
    reserveAria: (day, start) => `Book the ${day} ${start} Pool on WhatsApp`,
  },
};
