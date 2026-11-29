/**
 * Centralized contact configuration for Al Qaim Traders.
 * Override via VITE_WHATSAPP_NUMBER in `.env` if needed.
 */
const envWhatsAppNumber = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? '';

export const WHATSAPP_DISPLAY_NUMBER = '+92 328 7865122';
export const WHATSAPP_NUMBER = (envWhatsAppNumber || '923287865122').replace(/[^\d]/g, '');

export function buildWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
