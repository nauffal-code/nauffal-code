export interface PagesEnv {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  WHATSAPP_NUMBER?: string;
  WHATSAPP_TOKEN_SECRET?: string;
  RATE_LIMIT_SALT?: string;
}

export interface PagesContext {
  request: Request;
  env: PagesEnv;
}

const API_SECURITY_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

export function jsonResponse(
  body: Record<string, unknown>,
  status: number = 200,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...API_SECURITY_HEADERS,
      ...extraHeaders,
    },
  });
}

export function methodNotAllowed(allow: string): Response {
  return jsonResponse({ error: 'Method not allowed.' }, 405, { Allow: allow });
}

export function getTokenSecret(env: PagesEnv): string | null {
  const secret = (env.WHATSAPP_TOKEN_SECRET || env.RATE_LIMIT_SALT || '').trim();
  return secret.length >= 16 ? secret : null;
}

export function getWhatsAppDigits(env: PagesEnv): string | null {
  const digits = (env.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  if (!digits || digits.length < 8 || digits.length > 16) return null;
  return digits;
}

export async function readJsonBody(request: Request, maxBytes: number = 65536): Promise<
  { ok: true; data: unknown } | { ok: false; status: number; error: string }
> {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    return { ok: false, status: 413, error: 'Request payload is too large.' };
  }
  const raw = await request.text();
  if (raw.length > maxBytes) {
    return { ok: false, status: 413, error: 'Request payload is too large.' };
  }
  if (!raw.trim()) {
    return { ok: true, data: {} };
  }
  try {
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return { ok: false, status: 400, error: 'Invalid JSON payload.' };
  }
}
