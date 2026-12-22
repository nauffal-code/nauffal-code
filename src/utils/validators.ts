import { z } from 'zod';

const singleLine = (value: string) =>
  value.replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();

export const inquirySchema = z.object({
  name: z
    .string()
    .transform(singleLine)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your name (at least 2 characters).')
        .max(100, 'Name must be 100 characters or fewer.'),
    ),
  email: z
    .string()
    .transform(singleLine)
    .pipe(
      z
        .string()
        .max(160, 'Email must be 160 characters or fewer.')
        .email('Please enter a valid email address.'),
    ),
  phone: z
    .string()
    .transform(singleLine)
    .pipe(z.string().max(30, 'Phone number must be 30 characters or fewer.'))
    .optional()
    .default(''),
  company: z
    .string()
    .transform(singleLine)
    .pipe(z.string().max(120, 'Company or organization must be 120 characters or fewer.'))
    .optional()
    .default(''),
  inquiryType: z.enum(['freelance', 'hiring', 'general']).default('freelance'),
  services: z.array(z.string().transform(singleLine).pipe(z.string().max(60))).max(10).optional().default([]),
  message: z
    .string()
    .trim()
    .min(10, 'Please include a short message (at least 10 characters).')
    .max(3000, 'Message must be 3,000 characters or fewer.'),
  website: z.string().max(200).optional().default(''), // Silent honeypot field
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const whatsappHandoffSchema = z.object({
  token: z
    .string()
    .trim()
    .min(16, 'Please submit the contact form first to unlock WhatsApp chat.')
    .max(2048, 'Invalid handoff token.'),
});

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function isSafeHttpUrl(url?: string): boolean {
  if (!url) return false;
  if (url.startsWith('/')) return !url.startsWith('//');
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatWhatsAppMessage(params: {
  name?: string;
  inquiryType?: string;
  services?: string[];
  message?: string;
}): string {
  const lines = ['Hello Naufal, I am reaching out from your portfolio (nauffal.code;).'];
  if (params.name?.trim()) lines.push(`Name: ${params.name.trim()}`);
  if (params.inquiryType?.trim()) lines.push(`Inquiry: ${params.inquiryType.trim()}`);
  if (params.services && params.services.length > 0) {
    lines.push(`Services: ${params.services.join(', ')}`);
  }
  if (params.message?.trim()) lines.push(`Message: ${params.message.trim()}`);
  return lines.join('\n');
}
