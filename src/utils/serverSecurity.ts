import crypto from 'node:crypto';

export interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
  maxBuckets?: number;
}

/**
 * Bounded per-key sliding-window rate limiter with automatic stale-entry pruning
 * so memory usage stays capped under high unique-IP traffic.
 */
export function createRateLimiter(options: RateLimiterOptions) {
  const { windowMs, maxRequests, maxBuckets = 5000 } = options;
  const buckets = new Map<string, number[]>();

  function prune(now: number) {
    for (const [key, timestamps] of buckets) {
      const fresh = timestamps.filter((t) => now - t < windowMs);
      if (fresh.length === 0) {
        buckets.delete(key);
      } else {
        buckets.set(key, fresh);
      }
    }
    while (buckets.size > maxBuckets) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey === undefined) break;
      buckets.delete(oldestKey);
    }
  }

  return {
    check(key: string, now: number = Date.now()): boolean {
      const existing = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
      if (existing.length >= maxRequests) {
        buckets.delete(key);
        buckets.set(key, existing);
        return true; // limited
      }
      existing.push(now);
      buckets.delete(key);
      buckets.set(key, existing);

      if (buckets.size > maxBuckets) {
        prune(now);
      }
      return false;
    },
    prune,
    size(): number {
      return buckets.size;
    },
  };
}

/**
 * Keyed HMAC-SHA256 hash so IPv4 addresses cannot be reversed via unsalted lookup tables.
 */
export function hashClientIp(rawIp: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(rawIp || 'unknown').digest('hex');
}

export interface WhatsAppHandoffEntry {
  name: string;
  inquiryType: string;
  services: string[];
  message: string;
  expiresAt: number;
}

/**
 * Expiring in-memory token store ensuring WhatsApp links are only issued after
 * a visitor completes a validated contact form submission.
 */
export function createWhatsAppTokenStore(ttlMs: number = 15 * 60 * 1000, maxEntries: number = 200) {
  const entries = new Map<string, WhatsAppHandoffEntry>();

  function prune(now: number = Date.now()) {
    for (const [token, entry] of entries) {
      if (entry.expiresAt <= now) {
        entries.delete(token);
      }
    }
    while (entries.size > maxEntries) {
      const oldest = entries.keys().next().value;
      if (oldest === undefined) break;
      entries.delete(oldest);
    }
  }

  return {
    issue(payload: Omit<WhatsAppHandoffEntry, 'expiresAt'>, now: number = Date.now()): string {
      prune(now);
      const token = crypto.randomBytes(24).toString('base64url');
      entries.set(token, { ...payload, expiresAt: now + ttlMs });
      return token;
    },
    verify(token: string, now: number = Date.now()): WhatsAppHandoffEntry | null {
      if (!token || typeof token !== 'string' || token.length < 16 || token.length > 128) {
        return null;
      }
      const entry = entries.get(token);
      if (!entry) return null;
      if (entry.expiresAt <= now) {
        entries.delete(token);
        return null;
      }
      return entry;
    },
    size(): number {
      return entries.size;
    },
  };
}

/**
 * Removes CR/LF and ASCII control characters from single-line header values.
 */
export function sanitizeHeaderLine(value: string, maxLength: number = 140): string {
  return value.replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}
