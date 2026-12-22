import { siteConfig } from '../config/siteConfig';

/**
 * Generates a properly URL-encoded wa.me link using the configured WhatsApp number.
 */
export function buildWhatsAppUrl(message?: string): string {
  const digitsOnly = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(message ?? siteConfig.contact.defaultWhatsAppMessage);
  return `https://wa.me/${digitsOnly}?text=${text}`;
}

/**
 * Generates a properly URL-encoded mailto link using the configured inquiry email.
 */
export function buildMailtoUrl(subject: string, body: string): string {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${siteConfig.contact.email}?subject=${encodedSubject}&body=${encodedBody}`;
}

/**
 * Builds a structured prefilled message for destination or tour inquiries.
 */
export function formatInquiryMessage(params: {
  topic: string;
  name?: string;
  email?: string;
  travelWindow?: string;
  travelers?: string;
  notes?: string;
}): string {
  const lines = [`Hello ${siteConfig.brand.name},`, '', `Inquiry regarding: ${params.topic}`];

  if (params.name) lines.push(`Name: ${params.name}`);
  if (params.email) lines.push(`Email: ${params.email}`);
  if (params.travelWindow) lines.push(`Preferred timeframe: ${params.travelWindow}`);
  if (params.travelers) lines.push(`Estimated travelers: ${params.travelers}`);
  if (params.notes) {
    lines.push('', 'Additional notes:', params.notes);
  } else {
    lines.push('', 'I would appreciate more information about planning this journey.');
  }

  return lines.join('\n');
}
