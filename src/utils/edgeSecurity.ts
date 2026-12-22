/**
 * Stateless Web Crypto (HMAC-SHA256) helpers that work identically in Node.js 22+,
 * Cloudflare Pages Functions / Workers, Deno, and Vercel Edge runtimes.
 */

export interface SignedWhatsAppPayload {
  name: string;
  inquiryType: string;
  services: string[];
  message: string;
  exp: number; // Unix timestamp in milliseconds
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(input: string): Uint8Array | null {
  if (!input || !/^[A-Za-z0-9\-_]+$/.test(input)) return null;
  const padded = input.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(input.length / 4) * 4, '=');
  try {
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    textEncoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
}

export function sanitizeSingleLine(value: string, maxLength: number = 140): string {
  return value.replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export async function signWhatsAppToken(
  payload: Omit<SignedWhatsAppPayload, 'exp'>,
  secret: string,
  ttlMs: number = 15 * 60 * 1000,
  now: number = Date.now(),
): Promise<string> {
  if (!secret || secret.length < 16) {
    throw new Error('Token signing secret must be at least 16 characters.');
  }
  const fullPayload: SignedWhatsAppPayload = {
    name: sanitizeSingleLine(payload.name, 100),
    inquiryType: sanitizeSingleLine(payload.inquiryType, 30),
    services: payload.services.map((s) => sanitizeSingleLine(s, 60)).slice(0, 10),
    message: payload.message.trim().slice(0, 500),
    exp: now + ttlMs,
  };
  const encodedPayload = bytesToBase64Url(textEncoder.encode(JSON.stringify(fullPayload)));
  const key = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign('HMAC', key, textEncoder.encode(encodedPayload));
  const encodedSig = bytesToBase64Url(new Uint8Array(sigBuf));
  return `${encodedPayload}.${encodedSig}`;
}

export async function verifyWhatsAppToken(
  token: string,
  secret: string,
  now: number = Date.now(),
): Promise<SignedWhatsAppPayload | null> {
  if (!token || !secret || secret.length < 16 || token.length > 2048) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encodedPayload, encodedSig] = parts;
  const sigBytes = base64UrlToBytes(encodedSig);
  const payloadBytes = base64UrlToBytes(encodedPayload);
  if (!sigBytes || !payloadBytes) return null;

  const key = await importHmacKey(secret);
  const valid = await crypto.subtle.verify(
    'HMAC',
    key,
    sigBytes.buffer as ArrayBuffer,
    textEncoder.encode(encodedPayload),
  );
  if (!valid) return null;

  try {
    const parsed: unknown = JSON.parse(textDecoder.decode(payloadBytes));
    if (!parsed || typeof parsed !== 'object') return null;
    const obj = parsed as Record<string, unknown>;
    if (
      typeof obj.name !== 'string' ||
      typeof obj.inquiryType !== 'string' ||
      !Array.isArray(obj.services) ||
      !obj.services.every((s) => typeof s === 'string') ||
      typeof obj.message !== 'string' ||
      typeof obj.exp !== 'number' ||
      !Number.isFinite(obj.exp)
    ) {
      return null;
    }
    if (obj.exp <= now) return null;
    return {
      name: obj.name,
      inquiryType: obj.inquiryType,
      services: obj.services,
      message: obj.message,
      exp: obj.exp,
    };
  } catch {
    return null;
  }
}

export async function hmacHex(value: string, secret: string): Promise<string> {
  const key = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign('HMAC', key, textEncoder.encode(value));
  const bytes = new Uint8Array(sigBuf);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}
