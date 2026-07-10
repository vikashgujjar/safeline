export const COMPANY_NAME = 'Safeline Express Packers And Movers';
export const PHONE_DISPLAY = '+91-9164750510';
export const PHONE_TEL = '+919164750510';
export const PHONE_DIGITS = '9164750510';
export const WHATSAPP_NUMBER = '919164750510';
export const SITE_DOMAIN = 'safelineexpresspackersmovers.in';
export const SITE_URL = `https://www.${SITE_DOMAIN}/`;

export function formatWhatsAppMessage(title, fields) {
  const lines = [`*${title}*`];
  for (const [label, value] of Object.entries(fields)) {
    if (value) lines.push(`${label}: ${value}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppLink(message) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}`;
}
