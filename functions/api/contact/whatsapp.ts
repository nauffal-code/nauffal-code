import { PROFILE } from '../../../src/data/portfolio';
import { verifyWhatsAppToken } from '../../../src/utils/edgeSecurity';
import { formatWhatsAppMessage, whatsappHandoffSchema } from '../../../src/utils/validators';
import {
  getTokenSecret,
  getWhatsAppDigits,
  jsonResponse,
  methodNotAllowed,
  readJsonBody,
  type PagesContext,
} from '../../_lib/http';

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  const bodyResult = await readJsonBody(request, 16 * 1024);
  if (!bodyResult.ok) {
    return jsonResponse({ error: bodyResult.error }, bodyResult.status);
  }

  const parsed = whatsappHandoffSchema.safeParse(bodyResult.data ?? {});
  if (!parsed.success) {
    return jsonResponse(
      { error: 'Please submit the contact form first to unlock WhatsApp chat.' },
      403,
    );
  }

  const secret = getTokenSecret(env);
  if (!secret) {
    return jsonResponse(
      {
        configured: false,
        fallbackEmail: PROFILE.email,
        message: 'WhatsApp direct chat is currently unavailable. Please follow up by email.',
      },
      200,
    );
  }

  const entry = await verifyWhatsAppToken(parsed.data.token, secret);
  if (!entry) {
    return jsonResponse(
      {
        error:
          'Your WhatsApp chat session expired. Please submit the contact form again or email directly.',
      },
      403,
    );
  }

  const digits = getWhatsAppDigits(env);
  if (!digits) {
    return jsonResponse(
      {
        configured: false,
        fallbackEmail: PROFILE.email,
        message: 'WhatsApp direct chat is currently unavailable. Please follow up by email.',
      },
      200,
    );
  }

  const text = formatWhatsAppMessage(entry);
  const url = `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  return jsonResponse({ configured: true, url }, 200);
}

export function onRequest(): Response {
  return methodNotAllowed('POST');
}
