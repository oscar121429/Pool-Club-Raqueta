import { SITE } from '@/config/site';

export const buildWhatsAppUrl = (message?: string): string => {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};
