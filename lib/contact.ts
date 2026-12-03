import nodemailer from 'nodemailer';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResult {
  status: number;
  body: {
    ok?: boolean;
    id?: string;
    receivedAt?: string;
    delivered?: boolean;
    provider?: 'smtp' | 'resend' | 'formspree';
    message?: string;
    error?: string;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FORMSPREE_ID_PATTERN = /^[a-zA-Z0-9_-]{4,32}$/;
const DEFAULT_RECIPIENT = 'purimanisha941@gmail.com';

function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLength);
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/\0+/g, '').trim().slice(0, maxLength);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactPayload(
  rawBody: unknown
): {valid: true; data: ContactPayload; isSpam?: boolean} | {valid: false; error: string} {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {valid: false, error: 'Invalid request body.'};
  }

  const record = rawBody as Record<string, unknown>;
  const honey = sanitizeSingleLine(record._honey, 120);
  if (honey.length > 0) {
    return {
      valid: true,
      isSpam: true,
      data: {
        name: 'Visitor',
        email: 'noreply@example.com',
        subject: 'Inquiry',
        message: 'Filtered spam submission.',
      },
    };
  }

  const name = sanitizeSingleLine(record.name, 120);
  const email = sanitizeSingleLine(record.email, 180);
  const subject = sanitizeSingleLine(record.subject, 200);
  const message = sanitizeMultiline(record.message, 3000);

  if (name.length < 2) {
    return {valid: false, error: 'Please enter your name (at least 2 characters).'};
  }
  if (!EMAIL_PATTERN.test(email)) {
    return {valid: false, error: 'Please enter a valid email address.'};
  }
  if (subject.length < 2) {
    return {valid: false, error: 'Please include a short subject.'};
  }
  if (message.length < 10) {
    return {valid: false, error: 'Please write a message of at least 10 characters.'};
  }

  return {
    valid: true,
    data: {name, email, subject, message},
  };
}

async function deliverViaSmtp(data: ContactPayload): Promise<boolean> {
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (!gmailPass && !(smtpHost && smtpUser && smtpPass)) {
    return false;
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const senderUser = process.env.GMAIL_USER?.trim() || smtpUser || DEFAULT_RECIPIENT;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || `Manisha Puri Portfolio <${senderUser}>`;

  const transporter = gmailPass
    ? nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER?.trim() || DEFAULT_RECIPIENT,
          pass: gmailPass,
        },
      })
    : nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />');

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: `${data.name} <${data.email}>`,
    subject: `[Portfolio] ${data.subject}`,
    text: [
      `New portfolio message from ${data.name} (${data.email})`,
      `Subject: ${data.subject}`,
      '',
      data.message,
    ].join('\n'),
    html: `
      <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #111827; max-width: 600px;">
        <h2 style="margin: 0 0 12px; color: #6d28d9;">New Portfolio Contact Message</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 4px 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
        <div style="padding: 14px 16px; border-radius: 8px; background: #f8fafc; border: 1px solid #e2e8f0;">
          ${safeMessage}
        </div>
      </div>
    `,
  });

  return true;
}

async function deliverViaResend(data: ContactPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return false;
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: data.email,
      subject: `[Portfolio] ${data.subject}`,
      text: [
        `New portfolio message from ${data.name} (${data.email})`,
        `Subject: ${data.subject}`,
        '',
        data.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Resend API error (${response.status}): ${errText.slice(0, 200)}`);
  }

  return true;
}

async function deliverViaFormspree(data: ContactPayload): Promise<boolean> {
  const formId = process.env.FORMSPREE_FORM_ID?.trim();
  if (!formId || !FORMSPREE_ID_PATTERN.test(formId)) {
    return false;
  }

  const response = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => '');
    throw new Error(`Formspree error (${response.status}): ${errText.slice(0, 200)}`);
  }

  return true;
}

export async function processContactSubmission(
  rawBody: unknown
): Promise<ContactSubmissionResult> {
  const validation = validateContactPayload(rawBody);
  if (validation.valid === false) {
    return {
      status: 400,
      body: {error: validation.error},
    };
  }

  const id = `msg-${Date.now().toString(36)}`;
  const receivedAt = new Date().toISOString();

  if (validation.isSpam) {
    return {
      status: 201,
      body: {
        ok: true,
        id,
        receivedAt,
        delivered: true,
        message: `Your message has been sent directly to ${DEFAULT_RECIPIENT}.`,
      },
    };
  }

  let delivered = false;
  let provider: 'smtp' | 'resend' | 'formspree' | undefined;

  try {
    if (
      process.env.GMAIL_APP_PASSWORD?.trim() ||
      (process.env.SMTP_HOST?.trim() &&
        process.env.SMTP_USER?.trim() &&
        process.env.SMTP_PASS?.trim())
    ) {
      delivered = await deliverViaSmtp(validation.data);
      if (delivered) provider = 'smtp';
    } else if (process.env.RESEND_API_KEY?.trim()) {
      delivered = await deliverViaResend(validation.data);
      if (delivered) provider = 'resend';
    } else if (process.env.FORMSPREE_FORM_ID?.trim()) {
      delivered = await deliverViaFormspree(validation.data);
      if (delivered) provider = 'formspree';
    }
  } catch (err) {
    console.error('Contact forwarding failed:', err);
    return {
      status: 502,
      body: {
        error:
          'Unable to forward via server email right now. Please try again or use Send via Email App / WhatsApp below.',
      },
    };
  }

  return {
    status: 201,
    body: {
      ok: true,
      id,
      receivedAt,
      delivered,
      provider,
      message: delivered
        ? `Your message has been sent directly to ${DEFAULT_RECIPIENT}.`
        : 'Validated for direct browser delivery.',
    },
  };
}
