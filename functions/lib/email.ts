/**
 * Provider-agnostic transactional email sender.
 *
 * Currently implemented for Resend's HTTP API (https://resend.com/docs/api-reference/emails/send-email).
 *
 * To swap to Brevo instead:
 *   1. Change the endpoint to https://api.brevo.com/v3/smtp/email
 *   2. Change the auth header to `api-key: ${env.EMAIL_API_KEY}`
 *   3. Map fields: sender -> { email, name }, to -> [{ email }],
 *      replyTo -> replyTo, subject/html/text map 1:1.
 */

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

export interface EmailEnv {
  EMAIL_API_KEY?: string;
  FROM_EMAIL?: string;
}

export async function sendEmail(
  env: EmailEnv,
  options: SendEmailOptions,
): Promise<{ ok: boolean; error?: string }> {
  if (!env.EMAIL_API_KEY || !env.FROM_EMAIL) {
    console.error('[email] EMAIL_API_KEY or FROM_EMAIL is not configured');
    return { ok: false, error: 'Email is not configured' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.EMAIL_API_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: env.FROM_EMAIL,
        to: [options.to],
        subject: options.subject,
        html: options.html,
        text: options.text,
        ...(options.replyTo ? { reply_to: options.replyTo } : {}),
      }),
    });

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.error(`[email] Resend API error ${res.status}: ${body.slice(0, 500)}`);
      return { ok: false, error: `Email provider returned ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    console.error('[email] sendEmail failed:', err);
    return { ok: false, error: 'Email send failed' };
  }
}
