import { siteConfig } from '../data/site';
import { getWhatsAppHref, isPlaceholder } from './schema';

export interface QuoteFieldEntry {
  label: string;
  value: string;
}

export interface QuoteContactSummary {
  name?: string;
  phone?: string;
  email?: string;
}

/** Builds a prefilled WhatsApp message from the current quote form answers. */
export function buildWhatsAppMessage(
  serviceLabel: string,
  fields: QuoteFieldEntry[],
  contact?: QuoteContactSummary,
): string {
  const summary = fields
    .filter((field) => field.value.trim().length > 0)
    .map((field) => `${field.label}: ${field.value}`)
    .join('; ');

  let message = `Hi RENTROX, I need ${serviceLabel}: ${summary || 'a quote'}`;
  if (contact?.name?.trim()) message += `. Name: ${contact.name.trim()}`;
  if (contact?.phone?.trim()) message += `. Phone: ${contact.phone.trim()}`;
  if (contact?.email?.trim()) message += `. Email: ${contact.email.trim()}`;
  return message;
}

/** Returns a wa.me URL for the message, or the /contact/ fallback while WhatsApp is a placeholder. */
export function quoteWhatsAppHref(message: string): string {
  if (isPlaceholder(siteConfig.whatsappNumber)) {
    return '/contact/';
  }
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (!digits) return '/contact/';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Fallback used by the form when the API is unreachable. */
export function quoteFallbackWhatsAppHref(serviceLabel: string): string {
  return quoteWhatsAppHref(buildWhatsAppMessage(serviceLabel, []));
}
