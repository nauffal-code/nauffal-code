import { PROFILE, SERVICES } from '../../src/data/portfolio';
import { sanitizeSingleLine, signWhatsAppToken } from '../../src/utils/edgeSecurity';
import { escapeHtml, inquirySchema } from '../../src/utils/validators';
import {
  getTokenSecret,
  getWhatsAppDigits,
  jsonResponse,
  methodNotAllowed,
  readJsonBody,
  type PagesContext,
} from '../_lib/http';

const MAX_REQUEST_BYTES = 64 * 1024;

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const bodyResult = await readJsonBody(request, MAX_REQUEST_BYTES);
  if (!bodyResult.ok) {
    return jsonResponse({ error: bodyResult.error }, bodyResult.status);
  }

  const parsed = inquirySchema.safeParse(bodyResult.data);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || 'form');
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return jsonResponse(
      {
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      },
      400,
    );
  }

  const data = parsed.data;

  // Silent honeypot check for automated spam bots (never issues a WhatsApp token).
  if (data.website && data.website.trim().length > 0) {
    return jsonResponse(
      {
        ok: true,
        message: 'Thank you — your message has been received.',
        whatsappAvailable: false,
      },
      200,
    );
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  const fromEmail = env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;

  if (!apiKey || !fromEmail) {
    return jsonResponse(
      {
        ok: false,
        emailDelivered: false,
        error: `Unable to deliver your message right now. Please email ${PROFILE.email} directly so your message is not missed.`,
        fallbackEmail: PROFILE.email,
      },
      503,
    );
  }

  const allowedServiceTitles = new Map(SERVICES.map((s) => [s.key, s.title]));
  const normalizedServices = Array.from(
    new Set(
      data.services
        .map((s) => allowedServiceTitles.get(s) ?? (SERVICES.some((x) => x.title === s) ? s : null))
        .filter((v): v is string => Boolean(v)),
    ),
  );

  const serviceList = normalizedServices.length > 0 ? normalizedServices.join(', ') : 'Not specified';
  const html = `
    <div style="font-family: 'Open Sans', Arial, sans-serif; color: #151515; line-height: 1.6;">
      <h2 style="color: #0a66c2; margin-bottom: 8px;">New Portfolio Inquiry</h2>
      <p style="margin: 0 0 16px; color: #555b6e;">Received via nauffal.code; contact form</p>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 6px 0; font-weight: 600;">Name</td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Phone</td><td>${escapeHtml(data.phone || 'Not provided')}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Company</td><td>${escapeHtml(data.company || 'Not provided')}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Inquiry Type</td><td>${escapeHtml(data.inquiryType)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Services</td><td>${escapeHtml(serviceList)}</td></tr>
      </table>
      <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e4e6eb;" />
      <p style="white-space: pre-wrap;">${escapeHtml(data.message)}</p>
    </div>
  `.trim();

  const safeSubject = sanitizeSingleLine(
    `[nauffal.code;] ${data.inquiryType} inquiry from ${data.name}`,
    150,
  );

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: sanitizeSingleLine(data.email, 160),
        subject: safeSubject,
        html,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      console.error(`[contact] Email forwarding failed with HTTP ${res.status}`);
      return jsonResponse(
        {
          ok: false,
          emailDelivered: false,
          error: `Unable to deliver your message right now. Please email ${PROFILE.email} directly so your message is not missed.`,
          fallbackEmail: PROFILE.email,
        },
        503,
      );
    }
  } catch (err) {
    const reason = err instanceof Error ? err.name : 'unknown_error';
    console.error(`[contact] Email forwarding exception (${reason})`);
    return jsonResponse(
      {
        ok: false,
        emailDelivered: false,
        error: `Unable to deliver your message right now. Please email ${PROFILE.email} directly so your message is not missed.`,
        fallbackEmail: PROFILE.email,
      },
      503,
    );
  }

  const secret = getTokenSecret(env);
  const waConfigured = getWhatsAppDigits(env) !== null && secret !== null;
  let whatsappToken: string | undefined;

  if (waConfigured && secret) {
    whatsappToken = await signWhatsAppToken(
      {
        name: data.name,
        inquiryType: data.inquiryType,
        services: normalizedServices,
        message: data.message.slice(0, 500),
      },
      secret,
      15 * 60 * 1000,
    );
  }

  return jsonResponse(
    {
      ok: true,
      id: crypto.randomUUID(),
      emailDelivered: true,
      message: `Thank you, ${data.name}. Your message has been sent to ${PROFILE.email}.`,
      whatsappAvailable: Boolean(whatsappToken),
      whatsappToken,
    },
    201,
  );
}

export function onRequest(): Response {
  return methodNotAllowed('POST');
}
