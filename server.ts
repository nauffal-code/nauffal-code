import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROJECTS, PROFILE, SERVICES } from './src/data/portfolio';
import type { InquiryRecord } from './src/types/portfolio';
import { filterProjects, type ProjectFilterCategory } from './src/utils/portfolioFilters';
import {
  createRateLimiter,
  createWhatsAppTokenStore,
  hashClientIp,
  sanitizeHeaderLine,
} from './src/utils/serverSecurity';
import {
  escapeHtml,
  formatWhatsAppMessage,
  inquirySchema,
  whatsappHandoffSchema,
} from './src/utils/validators';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const SITE_URL = (process.env.APP_URL || 'https://nauffal-code.pages.dev').replace(/\/$/, '');
const isPreviewHost =
  !isProduction || /ais-(dev|pre)-.*\.run\.app/i.test(SITE_URL) || /localhost|127\.0\.0\.1/i.test(SITE_URL);

// Ephemeral per-boot fallback secret avoids rainbow-table reversal of IPv4 hashes.
const RATE_LIMIT_SECRET =
  process.env.RATE_LIMIT_SALT?.trim() || crypto.randomBytes(32).toString('hex');

// Lightweight bounded audit log of delivered inquiries (connect PostgreSQL via db/schema.sql for persistence).
const inquiryStore: InquiryRecord[] = [];

const contactLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 6,
  maxBuckets: 5000,
});

const whatsappLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 10,
  maxBuckets: 5000,
});

const whatsappTokens = createWhatsAppTokenStore(15 * 60 * 1000, 200);

const LEGACY_REDIRECTS: Record<string, string> = {
  '/work': '/projects',
  '/about': '/experience',
  '/project/wedInv_1/wedInv_1': '/invitations/1',
  '/project/wedInv_2/wedInv_2': '/invitations/2',
  '/project/tictactoe': '/sandbox/tictactoe',
  '/project/snake_game': '/sandbox/snake',
  '/project/memory_game': '/sandbox/memory',
  '/project/color_flipper': '/sandbox/color-flipper',
  '/project/grocery_bud': '/sandbox/grocery-bud',
};

const KNOWN_STATIC_ROUTES = new Set([
  '/',
  '/projects',
  '/experience',
  '/contact',
  '/privacy',
  '/invitations/1',
  '/invitations/2',
]);
const KNOWN_PROJECT_SLUGS = new Set(PROJECTS.filter((p) => p.category !== 'sandbox').map((p) => p.slug));
const KNOWN_SANDBOX_SLUGS = new Set(PROJECTS.filter((p) => p.category === 'sandbox').map((p) => p.slug));

function isKnownSpaRoute(rawPathname: string): boolean {
  const clean = rawPathname !== '/' ? rawPathname.replace(/\/+$/, '') : '/';
  if (KNOWN_STATIC_ROUTES.has(clean)) return true;
  if (clean.startsWith('/projects/')) {
    return KNOWN_PROJECT_SLUGS.has(clean.slice('/projects/'.length));
  }
  if (clean.startsWith('/sandbox/')) {
    return KNOWN_SANDBOX_SLUGS.has(clean.slice('/sandbox/'.length));
  }
  return false;
}

function getClientIpKey(req: Request): string {
  // Uses Express req.ip (respecting trust proxy: 1) rather than raw x-forwarded-for.
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  return hashClientIp(ip, RATE_LIMIT_SECRET);
}

function getConfiguredWhatsAppDigits(): string | null {
  const digits = (process.env.WHATSAPP_NUMBER || '').replace(/\D/g, '');
  if (!digits || digits.length < 8 || digits.length > 16) return null;
  return digits;
}

async function sendViaResend(record: InquiryRecord): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;
  if (!apiKey || !fromEmail) return false;

  const serviceList = record.services.length > 0 ? record.services.join(', ') : 'Not specified';
  const html = `
    <div style="font-family: 'Open Sans', Arial, sans-serif; color: #151515; line-height: 1.6;">
      <h2 style="color: #0a66c2; margin-bottom: 8px;">New Portfolio Inquiry</h2>
      <p style="margin: 0 0 16px; color: #555b6e;">Received via nauffal.code; contact form</p>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
        <tr><td style="padding: 6px 0; font-weight: 600;">Name</td><td>${escapeHtml(record.name)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td>${escapeHtml(record.email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Phone</td><td>${escapeHtml(record.phone || 'Not provided')}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Company</td><td>${escapeHtml(record.company || 'Not provided')}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Inquiry Type</td><td>${escapeHtml(record.inquiryType)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Services</td><td>${escapeHtml(serviceList)}</td></tr>
      </table>
      <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e4e6eb;" />
      <p style="white-space: pre-wrap;">${escapeHtml(record.message)}</p>
    </div>
  `.trim();

  const safeSubject = sanitizeHeaderLine(
    `[nauffal.code;] ${record.inquiryType} inquiry from ${record.name}`,
    150,
  );

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: sanitizeHeaderLine(record.email, 160),
      subject: safeSubject,
      html,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    console.error(`[contact] Email forwarding failed with HTTP ${res.status}`);
    return false;
  }

  return true;
}

const DEV_BLOCKED_EXACT = new Set([
  '/server.ts',
  '/package.json',
  '/package-lock.json',
  '/bun.lock',
  '/bun.lockb',
  '/tsconfig.json',
  '/vite.config.ts',
  '/metadata.json',
  '/db',
]);

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers (tuned so Google Fonts and preview iframe stay functional)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');

    if (isPreviewHost) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    }

    if (isProduction && (req.secure || req.headers['x-forwarded-proto'] === 'https')) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    const csp = isProduction
      ? [
          "default-src 'self'",
          "script-src 'self'",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com data:",
          "img-src 'self' data: https:",
          "connect-src 'self'",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
          "frame-ancestors 'self' https://*.google.com https://*.googleapis.com https://aistudio.google.com",
        ].join('; ')
      : [
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
        ].join('; ');
    res.setHeader('Content-Security-Policy', csp);
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  // SEO endpoints
  app.get('/robots.txt', (_req: Request, res: Response) => {
    if (isPreviewHost) {
      res.type('text/plain').send(['User-agent: *', 'Disallow: /'].join('\n'));
      return;
    }
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${SITE_URL}/sitemap.xml`,
      ].join('\n'),
    );
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const routes = [
      '/',
      '/projects',
      '/experience',
      '/contact',
      '/privacy',
      '/invitations/1',
      '/invitations/2',
      ...PROJECTS.filter((p) => p.category !== 'sandbox').map((p) => `/projects/${p.slug}`),
      ...PROJECTS.filter((p) => p.category === 'sandbox').map((p) => `/sandbox/${p.slug}`),
    ];
    const today = new Date().toISOString().slice(0, 10);
    const urls = routes
      .map(
        (route) =>
          `  <url><loc>${escapeHtml(SITE_URL + route)}</loc><lastmod>${today}</lastmod></url>`,
      )
      .join('\n');
    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
      );
  });

  // GET /api/projects
  app.get('/api/projects', (req: Request, res: Response) => {
    const rawCat = typeof req.query.category === 'string' ? req.query.category : 'all';
    const validCategories: ProjectFilterCategory[] = ['all', 'flagship', 'invitation', 'sandbox'];
    const category: ProjectFilterCategory = validCategories.includes(
      rawCat as ProjectFilterCategory,
    )
      ? (rawCat as ProjectFilterCategory)
      : 'all';
    const stack = typeof req.query.stack === 'string' ? req.query.stack.slice(0, 40) : 'All';
    const query = typeof req.query.q === 'string' ? req.query.q.slice(0, 100) : '';

    const results = filterProjects(PROJECTS, { category, stack, query });
    res.json({ projects: results, total: results.length });
  });
  app.all('/api/projects', (_req: Request, res: Response) => {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
  });

  // POST /api/contact
  app.post('/api/contact', async (req: Request, res: Response) => {
    const ipKey = getClientIpKey(req);
    if (contactLimiter.check(ipKey)) {
      res.status(429).json({
        error: 'Too many inquiries sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = inquirySchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const data = parsed.data;

    // Silent honeypot check for automated spam bots (never issues a WhatsApp token).
    if (data.website && data.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        message: 'Thank you — your message has been received.',
        whatsappAvailable: false,
      });
      return;
    }

    const allowedServiceTitles = new Map(SERVICES.map((s) => [s.key, s.title]));
    const normalizedServices = Array.from(
      new Set(
        data.services
          .map((s) => allowedServiceTitles.get(s) ?? (SERVICES.some((x) => x.title === s) ? s : null))
          .filter((v): v is string => Boolean(v)),
      ),
    );

    const record: InquiryRecord = {
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
      phone: data.phone || undefined,
      company: data.company || undefined,
      inquiryType: data.inquiryType,
      services: normalizedServices,
      message: data.message,
      createdAt: new Date().toISOString(),
      emailDelivered: false,
    };

    try {
      record.emailDelivered = await sendViaResend(record);
    } catch (err) {
      const reason = err instanceof Error ? err.name : 'unknown_error';
      console.error(`[contact] Email forwarding exception (${reason})`);
      record.emailDelivered = false;
    }

    if (!record.emailDelivered) {
      res.status(503).json({
        ok: false,
        emailDelivered: false,
        error: `Unable to deliver your message right now. Please email ${PROFILE.email} directly so your message is not missed.`,
        fallbackEmail: PROFILE.email,
      });
      return;
    }

    inquiryStore.push(record);
    if (inquiryStore.length > 200) {
      inquiryStore.shift();
    }

    const waConfigured = getConfiguredWhatsAppDigits() !== null;
    const whatsappToken = waConfigured
      ? whatsappTokens.issue({
          name: record.name,
          inquiryType: record.inquiryType,
          services: record.services,
          message: record.message.slice(0, 500),
        })
      : undefined;

    res.status(201).json({
      ok: true,
      id: record.id,
      emailDelivered: true,
      message: `Thank you, ${record.name}. Your message has been sent to ${PROFILE.email}.`,
      whatsappAvailable: Boolean(whatsappToken),
      whatsappToken,
    });
  });
  app.all('/api/contact', (_req: Request, res: Response) => {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
  });

  // POST /api/contact/whatsapp — Unlocked only after a validated contact form submission
  app.post('/api/contact/whatsapp', (req: Request, res: Response) => {
    const ipKey = getClientIpKey(req);
    if (whatsappLimiter.check(`wa:${ipKey}`)) {
      res.status(429).json({
        error: 'Please wait a moment before requesting another WhatsApp link.',
      });
      return;
    }

    const parsed = whatsappHandoffSchema.safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(403).json({
        error: 'Please submit the contact form first to unlock WhatsApp chat.',
      });
      return;
    }

    const entry = whatsappTokens.verify(parsed.data.token);
    if (!entry) {
      res.status(403).json({
        error: 'Your WhatsApp chat session expired. Please submit the contact form again or email directly.',
      });
      return;
    }

    const digits = getConfiguredWhatsAppDigits();
    if (!digits) {
      res.status(200).json({
        configured: false,
        fallbackEmail: PROFILE.email,
        message: 'WhatsApp direct chat is currently unavailable. Please follow up by email.',
      });
      return;
    }

    const text = formatWhatsAppMessage(entry);
    const url = `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
    res.status(200).json({ configured: true, url });
  });
  app.all('/api/contact/whatsapp', (_req: Request, res: Response) => {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
  });

  // Catch-all JSON 404 for unknown API paths
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.' });
  });

  // Block raw backend/config/schema files from being served in dev mode
  if (!isProduction) {
    app.use((req, res, next) => {
      const reqPath = req.path;
      if (
        DEV_BLOCKED_EXACT.has(reqPath) ||
        reqPath.startsWith('/db/') ||
        /^\/\.(?!vite\/)/.test(reqPath)
      ) {
        res.status(404).type('text/plain').send('Not found');
        return;
      }
      next();
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production server-side 301 legacy redirects
    for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
      app.get(from, (req: Request, res: Response) => {
        const qs = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
        res.redirect(301, `${to}${qs}`);
      });
    }

    // Resolve dist/ relative to either compiled dist-server/server.mjs or root server.ts
    const candidateDist = [
      path.resolve(__dirname, 'dist'),
      path.resolve(__dirname, '../dist'),
    ];
    const distPath = candidateDist.find((dir) => fs.existsSync(path.join(dir, 'index.html'))) || candidateDist[0];

    if (fs.existsSync(distPath)) {
      app.use(
        express.static(distPath, {
          dotfiles: 'ignore',
          index: false,
          maxAge: '1h',
        }),
      );
      app.get('*', (req: Request, res: Response) => {
        const statusCode = isKnownSpaRoute(req.path) ? 200 : 404;
        res.status(statusCode).sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  // Centralized JSON error handler (prevents leaking stack traces or filesystem paths)
  app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
    const bodyErr = err as { type?: string; status?: number; message?: string };
    if (bodyErr?.type === 'entity.parse.failed' || err instanceof SyntaxError) {
      res.status(400).json({ error: 'Invalid JSON payload.' });
      return;
    }
    if (bodyErr?.type === 'entity.too.large' || bodyErr?.status === 413) {
      res.status(413).json({ error: 'Request payload is too large.' });
      return;
    }
    console.error(`[server] Unhandled error on ${req.method} ${req.path}`);
    if (req.path.startsWith('/api/')) {
      res.status(500).json({ error: 'An unexpected server error occurred.' });
      return;
    }
    res.status(500).type('text/plain').send('Internal Server Error');
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : err);
  process.exit(1);
});
