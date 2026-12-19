import { sendEmail } from '../lib/email';
import { siteConfig } from '../../src/data/site';

interface Env {
  TURNSTILE_SECRET_KEY?: string;
  EMAIL_API_KEY?: string;
  LEADS_TO_EMAIL?: string;
  FROM_EMAIL?: string;
  SHEETS_WEBHOOK_URL?: string;
  QUOTE_RATE_LIMIT_KV?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  };
}

interface PagesContext {
  request: Request;
  env: Env;
  waitUntil?: (promise: Promise<unknown>) => void;
}

const ALLOWED_SERVICES = ['rent', 'buy', 'configure', 'network', 'ewaste', 'other'] as const;
type ServiceKey = (typeof ALLOWED_SERVICES)[number];

const SERVICE_LABELS: Record<ServiceKey, string> = {
  rent: 'IT Equipment Rental',
  buy: 'IT Equipment Purchase',
  configure: 'Custom PC / Workstation Build',
  network: 'Network Solutions & Support',
  ewaste: 'E-Waste Collection',
  other: 'Other / General Enquiry',
};

const CONTACT_METHODS = ['phone', 'email', 'whatsapp'] as const;

const MAX_FIELD_LENGTH = 500;
const MAX_FIELDS = 50;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_SECONDS = 600;

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/[^\d]/g, '');
  const national = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(national);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

async function verifyTurnstile(secret: string, token: string, ip: string): Promise<boolean> {
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret,
        response: token,
        remoteip: ip,
      }).toString(),
    });
    if (!res.ok) {
      console.error(`[quote] Turnstile siteverify returned ${res.status}`);
      return false;
    }
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error('[quote] Turnstile verification failed:', err);
    return false;
  }
}

interface LeadField {
  label: string;
  value: string;
}

interface LeadPayload {
  service?: unknown;
  serviceLabel?: unknown;
  fields?: unknown;
  contact?: {
    name?: unknown;
    company?: unknown;
    phone?: unknown;
    email?: unknown;
    preferredContact?: unknown;
  };
  consent?: unknown;
  website?: unknown;
  pageUrl?: unknown;
  turnstileToken?: unknown;
}

function sanitizeFields(input: unknown): LeadField[] {
  if (!Array.isArray(input)) return [];
  return input
    .slice(0, MAX_FIELDS)
    .map((entry) => {
      if (typeof entry !== 'object' || entry === null) return null;
      const { label, value } = entry as { label?: unknown; value?: unknown };
      if (typeof label !== 'string' || typeof value !== 'string') return null;
      return {
        label: label.slice(0, 120),
        value: value.slice(0, MAX_FIELD_LENGTH),
      };
    })
    .filter((entry): entry is LeadField => entry !== null && entry.value.trim().length > 0);
}

function buildLeadEmailHtml(
  serviceLabel: string,
  fields: LeadField[],
  contact: { name: string; company: string; phone: string; email: string; preferredContact: string },
  pageUrl: string,
  timestamp: string,
): string {
  const rows: [string, string][] = [
    ['Service', serviceLabel],
    ...fields.map((f): [string, string] => [f.label, f.value]),
    ['Name', contact.name],
    ['Company', contact.company],
    ['Phone', contact.phone],
    ['Email', contact.email],
    ['Preferred contact', contact.preferredContact],
    ['Page URL', pageUrl],
    ['Submitted at', timestamp],
  ].filter(([, v]) => v.trim().length > 0);

  const body = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px;border:1px solid #ddd;font-weight:600;vertical-align:top">${esc(label)}</td><td style="padding:6px 12px;border:1px solid #ddd">${esc(value)}</td></tr>`,
    )
    .join('');

  return `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0B1F3A">
    <h2 style="margin:0 0 12px">New quote request: ${esc(serviceLabel)} – ${esc(contact.name)}</h2>
    <table style="border-collapse:collapse;width:100%;max-width:640px">${body}</table>
    <p style="margin-top:16px;color:#666;font-size:12px">Sent from the RENTROX website quote form.</p>
  </body></html>`;
}

function buildLeadEmailText(
  serviceLabel: string,
  fields: LeadField[],
  contact: { name: string; company: string; phone: string; email: string; preferredContact: string },
  pageUrl: string,
  timestamp: string,
): string {
  const lines = [
    `New quote request: ${serviceLabel} – ${contact.name}`,
    '',
    ...fields.map((f) => `${f.label}: ${f.value}`),
    `Name: ${contact.name}`,
    contact.company ? `Company: ${contact.company}` : '',
    `Phone: ${contact.phone}`,
    `Email: ${contact.email}`,
    `Preferred contact: ${contact.preferredContact}`,
    `Page URL: ${pageUrl}`,
    `Submitted at: ${timestamp}`,
  ].filter(Boolean);
  return lines.join('\n');
}

function buildCustomerEmail(serviceLabel: string, fields: LeadField[], name: string): { subject: string; html: string; text: string } {
  const subject = 'We received your request – RENTROX';
  const summary = fields
    .map((f) => `<li><strong>${esc(f.label)}:</strong> ${esc(f.value)}</li>`)
    .join('');
  const summaryText = fields.map((f) => `${f.label}: ${f.value}`).join('\n');

  const text = [
    `Hello ${name},`,
    '',
    'Thank you for your enquiry. We have received your request for the following:',
    '',
    summaryText || '(details as discussed)',
    '',
    `You can expect a reply within [[RESPONSE_TIME]].`,
    '',
    `If you need to reach us sooner:`,
    `Phone: ${siteConfig.phone}`,
    `Email: ${siteConfig.email}`,
    `WhatsApp: ${siteConfig.whatsappNumber}`,
    '',
    'Regards,',
    'The RENTROX Team',
  ].join('\n');

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#0B1F3A;max-width:600px">
    <h2 style="margin:0 0 12px">We received your request</h2>
    <p>Hello ${esc(name)},</p>
    <p>Thank you for your enquiry${serviceLabel ? ` regarding <strong>${esc(serviceLabel)}</strong>` : ''}. We have received your request for the following:</p>
    <ul>${summary}</ul>
    <p>You can expect a reply within [[RESPONSE_TIME]].</p>
    <p>If you need to reach us sooner:<br>
      Phone: ${esc(siteConfig.phone)}<br>
      Email: ${esc(siteConfig.email)}<br>
      WhatsApp: ${esc(siteConfig.whatsappNumber)}</p>
    <p>Regards,<br>The RENTROX Team</p>
  </body></html>`;

  return { subject, html, text };
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  if (request.method !== 'POST') {
    return json(405, { ok: false, error: 'Method not allowed' });
  }

  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return json(400, { ok: false, error: 'Invalid request body' });
  }

  // Honeypot: silently reject bot submissions that fill the hidden field
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    console.warn('[quote] Honeypot triggered');
    return json(400, { ok: false, error: 'Invalid submission' });
  }

  // Service validation
  const service = body.service as ServiceKey;
  if (!ALLOWED_SERVICES.includes(service)) {
    return json(400, { ok: false, error: 'Please choose a valid service.' });
  }
  const serviceLabel =
    typeof body.serviceLabel === 'string' && body.serviceLabel.trim().length > 0
      ? body.serviceLabel.slice(0, 120)
      : SERVICE_LABELS[service];

  // Contact validation
  const contact = {
    name: typeof body.contact?.name === 'string' ? body.contact.name.trim().slice(0, 120) : '',
    company: typeof body.contact?.company === 'string' ? body.contact.company.trim().slice(0, 160) : '',
    phone: typeof body.contact?.phone === 'string' ? body.contact.phone.trim().slice(0, 30) : '',
    email: typeof body.contact?.email === 'string' ? body.contact.email.trim().slice(0, 160) : '',
    preferredContact:
      typeof body.contact?.preferredContact === 'string' &&
      (CONTACT_METHODS as readonly string[]).includes(body.contact.preferredContact)
        ? body.contact.preferredContact
        : 'phone',
  };

  if (!contact.name) return json(400, { ok: false, error: 'Name is required.' });
  if (!isValidPhone(contact.phone)) {
    return json(400, { ok: false, error: 'Enter a valid phone number.' });
  }
  if (!isValidEmail(contact.email)) {
    return json(400, { ok: false, error: 'Enter a valid email address.' });
  }
  if (body.consent !== true) {
    return json(400, { ok: false, error: 'Consent is required.' });
  }

  const fields = sanitizeFields(body.fields);
  const pageUrl = typeof body.pageUrl === 'string' ? body.pageUrl.slice(0, 500) : '';
  const timestamp = new Date().toISOString();
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';

  // Turnstile verification (skipped when no secret is configured, e.g. local dev)
  if (env.TURNSTILE_SECRET_KEY) {
    const token = typeof body.turnstileToken === 'string' ? body.turnstileToken : '';
    if (!token) {
      return json(400, { ok: false, error: 'Verification is required.' });
    }
    const verified = await verifyTurnstile(env.TURNSTILE_SECRET_KEY, token, ip);
    if (!verified) {
      return json(400, { ok: false, error: 'Verification failed. Please try again.' });
    }
  }

  // Light rate limiting when a KV namespace is bound (optional binding)
  // Bind a KV namespace to QUOTE_RATE_LIMIT_KV in the Pages project settings to enable.
  if (env.QUOTE_RATE_LIMIT_KV) {
    const key = `quote:${ip}`;
    const now = Date.now();
    let entry = { count: 0, reset: now + RATE_LIMIT_WINDOW_SECONDS * 1000 };
    try {
      const raw = await env.QUOTE_RATE_LIMIT_KV.get(key);
      if (raw) entry = { ...entry, ...(JSON.parse(raw) as typeof entry) };
    } catch {
      // Corrupt entry — treat as fresh
    }
    if (now > entry.reset) {
      entry = { count: 0, reset: now + RATE_LIMIT_WINDOW_SECONDS * 1000 };
    }
    if (entry.count >= RATE_LIMIT_MAX) {
      return json(429, { ok: false, error: 'Too many submissions. Please try again later.' });
    }
    entry.count += 1;
    await env.QUOTE_RATE_LIMIT_KV.put(key, JSON.stringify(entry), {
      expirationTtl: RATE_LIMIT_WINDOW_SECONDS,
    });
  }

  // Lead notification email
  if (!env.LEADS_TO_EMAIL) {
    console.error('[quote] LEADS_TO_EMAIL is not configured');
    return json(500, { ok: false, error: 'Quote service is not configured.' });
  }

  const leadResult = await sendEmail(env, {
    to: env.LEADS_TO_EMAIL,
    subject: `New quote request: ${serviceLabel} – ${contact.name}`,
    html: buildLeadEmailHtml(serviceLabel, fields, contact, pageUrl, timestamp),
    text: buildLeadEmailText(serviceLabel, fields, contact, pageUrl, timestamp),
    replyTo: contact.email,
  });

  if (!leadResult.ok) {
    return json(502, { ok: false, error: 'Could not send your request. Please try again or contact us on WhatsApp.' });
  }

  // Customer acknowledgement (best effort — do not fail the request if this fails)
  const ack = buildCustomerEmail(serviceLabel, fields, contact.name);
  sendEmail(env, {
    to: contact.email,
    subject: ack.subject,
    html: ack.html,
    text: ack.text,
  }).then((result) => {
    if (!result.ok) console.error('[quote] Customer acknowledgement email failed');
  });

  // Optional Google Sheets lead logging — fire and forget
  if (env.SHEETS_WEBHOOK_URL) {
    const sheetPayload = {
      service: serviceLabel,
      fields,
      contact,
      pageUrl,
      submittedAt: timestamp,
    };
    const sheetPromise = fetch(env.SHEETS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(sheetPayload),
    }).catch((err) => console.error('[quote] Sheets webhook failed:', err));
    if (context.waitUntil) {
      context.waitUntil(sheetPromise);
    }
  }

  return json(200, { ok: true });
}
