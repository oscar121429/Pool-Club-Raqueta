export const SITE = {
  clubName: 'Club de Raqueta Benalmádena',
  /** Formato internacional sin '+' ni espacios */
  whatsappNumber: '34638896881',
  phoneDisplay: '+34 638 896 881',
  address: {
    name: 'Club de Raqueta de Benalmádena',
    street: 'Av. las Palmeras, S/N',
    city: '29630 Benalmádena, Málaga',
  },
  /** Precio por persona (incluye una consumición) */
  priceEur: 8,
} as const;

const MAPS_QUERY = encodeURIComponent(
  `${SITE.address.name}, ${SITE.address.street}, ${SITE.address.city}`,
);

/** Abre la app de Google Maps en móvil y la web en escritorio */
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
export const MAPS_EMBED_URL = `https://maps.google.com/maps?q=${MAPS_QUERY}&z=16&hl=es&output=embed`;
