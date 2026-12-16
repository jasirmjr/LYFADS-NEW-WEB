import { isCmsConfigured, sendLeadEmail } from './cms';

// WhatsApp number that receives enquiries, digits only with country code (e.g. 919876543210).
export const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || '919886012345').replace(/\D/g, '');

// The same number formatted for display, e.g. "+91 98860 12345".
export const WHATSAPP_DISPLAY =
  WHATSAPP_NUMBER.length === 12 && WHATSAPP_NUMBER.startsWith('91')
    ? `+91 ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`
    : `+${WHATSAPP_NUMBER}`;

// wa.me link to the business number with an optional pre-typed message.
export function whatsAppUrl(message = '') {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${WHATSAPP_NUMBER}${text}`;
}

const LABELS = {
  name: 'Name',
  company: 'Company',
  phone: 'Phone',
  email: 'Email',
  service: 'Service',
  budget: 'Budget',
  timeline: 'Timeline',
  notes: 'Message',
};

export function whatsAppLeadUrl(lead) {
  const lines = ['Hi LYF ADS, I have an enquiry from your website:', ''];
  for (const [field, label] of Object.entries(LABELS)) {
    if (lead[field]) lines.push(`${label}: ${lead[field]}`);
  }
  return whatsAppUrl(lines.join("\n"));
}

/**
 * Send a website enquiry to the owner:
 *  1. opens WhatsApp with the details typed in, ready for the visitor to send;
 *  2. emails the details through the CMS Worker.
 * Call it directly from the submit handler (before any await) so the browser
 * allows the WhatsApp tab to open.
 */
export function submitLead(lead, { openWhatsApp = true } = {}) {
  if (openWhatsApp) {
    window.open(whatsAppLeadUrl(lead), '_blank', 'noopener,noreferrer');
  }
  if (!isCmsConfigured()) {
    console.warn('VITE_CMS_API_URL is not set: lead email skipped.');
    return Promise.resolve({ ok: false, skipped: true });
  }
  return sendLeadEmail(lead);
}
