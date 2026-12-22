import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolio';
import { filterProjects, findProjectBySlug, getAdjacentProjects } from './portfolioFilters';
import {
  escapeHtml,
  formatWhatsAppMessage,
  inquirySchema,
  isSafeHttpUrl,
  whatsappHandoffSchema,
} from './validators';
import {
  createRateLimiter,
  createWhatsAppTokenStore,
  hashClientIp,
  sanitizeHeaderLine,
} from './serverSecurity';
import {
  hmacHex,
  sanitizeSingleLine,
  signWhatsAppToken,
  verifyWhatsAppToken,
} from './edgeSecurity';
import {
  addGroceryItem,
  createMemoryDeck,
  evaluateTicTacToe,
  generateRandomHex,
  getContrastRatio,
  isOppositeDirection,
  pickCpuMove,
  removeGroceryItem,
  spawnFood,
  stepSnake,
  toggleGroceryItem,
  updateGroceryItem,
} from './sandboxLogic';

test('filterProjects separates flagship, invitation, and sandbox items accurately', () => {
  const flagship = filterProjects(PROJECTS, { category: 'flagship' });
  assert.equal(flagship.length, 4);
  assert.ok(flagship.every((p) => p.category === 'flagship'));

  const edu = findProjectBySlug(PROJECTS, 'education-quiz-django');
  assert.ok(edu);
  assert.equal(edu.title, 'Education Quiz Web Application (Django)');
  assert.equal(edu.ownership, 'Academic Project');

  const invitations = filterProjects(PROJECTS, { category: 'invitation' });
  assert.equal(invitations.length, 2);

  const sandbox = filterProjects(PROJECTS, { category: 'sandbox' });
  assert.equal(sandbox.length, 5);
});

test('filterProjects filters by stack and search query', () => {
  const djangoProjects = filterProjects(PROJECTS, { stack: 'Django' });
  assert.deepEqual(
    djangoProjects.map((p) => p.slug),
    ['dapurku-umkm-marketplace', 'education-quiz-django'],
  );

  const searchResult = filterProjects(PROJECTS, { query: 'cloudflare' });
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].slug, 'content-creator-portfolio');
});

test('getAdjacentProjects skips sandbox games', () => {
  const { prev, next } = getAdjacentProjects(PROJECTS, 'dapurku-umkm-marketplace');
  assert.equal(prev, undefined);
  assert.equal(next?.slug, 'education-quiz-django');
});

test('inquirySchema validates valid payloads and rejects invalid ones', () => {
  const valid = inquirySchema.safeParse({
    name: 'Naufal Client',
    email: 'client@example.com',
    inquiryType: 'freelance',
    services: ['fullstack_dev'],
    message: 'Looking to build a full-stack booking web application.',
  });
  assert.equal(valid.success, true);

  const invalid = inquirySchema.safeParse({
    name: 'A',
    email: 'not-an-email',
    message: 'short',
  });
  assert.equal(invalid.success, false);
});

test('escapeHtml and isSafeHttpUrl protect against unsafe injection', () => {
  assert.equal(escapeHtml('<script>"x"</script>'), '&lt;script&gt;&quot;x&quot;&lt;/script&gt;');
  assert.equal(isSafeHttpUrl('https://github.com/nauffal-rizky'), true);
  assert.equal(isSafeHttpUrl('/projects/dapurku-umkm-marketplace'), true);
  assert.equal(isSafeHttpUrl('//evil.example.com'), false);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,hi'), false);
});

test('formatWhatsAppMessage builds clean readable output', () => {
  const msg = formatWhatsAppMessage({
    name: 'Rina',
    inquiryType: 'freelance',
    services: ['Full-Stack Development'],
    message: 'Need a portfolio site',
  });
  assert.match(msg, /Name: Rina/);
  assert.match(msg, /Services: Full-Stack Development/);
});

test('Tic Tac Toe winner detection and CPU blocking', () => {
  const xWin = evaluateTicTacToe(['X', 'X', 'X', 'O', 'O', null, null, null, null]);
  assert.equal(xWin.winner, 'X');
  assert.deepEqual(xWin.winningLine, [0, 1, 2]);

  const draw = evaluateTicTacToe(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X']);
  assert.equal(draw.isDraw, true);
  assert.equal(draw.winner, null);

  const block = pickCpuMove(['X', 'X', null, null, 'O', null, null, null, null], 'O');
  assert.equal(block, 2);
});

test('Snake movement, growth, opposite guard, and food spawn', () => {
  assert.equal(isOppositeDirection('UP', 'DOWN'), true);
  assert.equal(isOppositeDirection('UP', 'LEFT'), false);

  const ate = stepSnake([{ x: 3, y: 3 }, { x: 2, y: 3 }], 'RIGHT', { x: 4, y: 3 }, 10);
  assert.equal(ate.ateFood, true);
  assert.equal(ate.snake.length, 3);
  assert.equal(ate.collided, false);

  const hitWall = stepSnake([{ x: 9, y: 3 }], 'RIGHT', { x: 0, y: 0 }, 10);
  assert.equal(hitWall.collided, true);

  const food = spawnFood([{ x: 0, y: 0 }], 2, () => 0);
  assert.notDeepEqual(food, { x: 0, y: 0 });
});

test('Memory deck, Color contrast, and Grocery CRUD helpers', () => {
  const deck = createMemoryDeck(['A', 'B', 'C'], () => 0.42);
  assert.equal(deck.length, 6);
  assert.equal(deck.filter((c) => c.pairKey === 'A').length, 2);

  assert.equal(getContrastRatio('#000000', '#FFFFFF'), 21);
  assert.match(generateRandomHex(() => 0.5), /^#[0-9A-F]{6}$/);

  let items = addGroceryItem([], '  Apples  ', '1');
  assert.equal(items[0].name, 'Apples');
  items = updateGroceryItem(items, '1', 'Green Apples');
  assert.equal(items[0].name, 'Green Apples');
  items = toggleGroceryItem(items, '1');
  assert.equal(items[0].completed, true);
  items = removeGroceryItem(items, '1');
  assert.equal(items.length, 0);
});

test('inquirySchema strips control characters and CR/LF from single-line fields', () => {
  const parsed = inquirySchema.safeParse({
    name: 'Alice\r\nBcc: evil@example.com',
    email: 'alice@example.com',
    company: 'Acme\u0000Corp\nInc',
    phone: '+62\r\n8123456',
    inquiryType: 'freelance',
    services: ['Web\r\nDevelopment'],
    message: 'Looking for a clean portfolio website build.',
  });
  assert.equal(parsed.success, true);
  if (!parsed.success) return;
  assert.equal(parsed.data.name, 'Alice Bcc: evil@example.com');
  assert.equal(parsed.data.company, 'Acme Corp Inc');
  assert.equal(parsed.data.phone, '+62 8123456');
  assert.equal(parsed.data.services[0], 'Web Development');
});

test('whatsappHandoffSchema rejects empty or short tokens and accepts valid tokens', () => {
  assert.equal(whatsappHandoffSchema.safeParse({}).success, false);
  assert.equal(whatsappHandoffSchema.safeParse({ token: 'short' }).success, false);
  assert.equal(
    whatsappHandoffSchema.safeParse({ token: 'a1b2c3d4e5f6g7h8i9j0k1l2' }).success,
    true,
  );
});

test('createRateLimiter enforces limits, expires stale windows, and caps bucket count', () => {
  const limiter = createRateLimiter({ windowMs: 1000, maxRequests: 2, maxBuckets: 3 });
  assert.equal(limiter.check('ip1', 100), false);
  assert.equal(limiter.check('ip1', 200), false);
  assert.equal(limiter.check('ip1', 300), true);
  // After window expires, requests are allowed again.
  assert.equal(limiter.check('ip1', 1500), false);

  limiter.check('ip2', 1500);
  limiter.check('ip3', 1500);
  limiter.check('ip4', 1500);
  assert.ok(limiter.size() <= 3);
});

test('hashClientIp produces deterministic keyed 64-char SHA-256 hex', () => {
  const h1 = hashClientIp('203.0.113.10', 'secret-a');
  const h2 = hashClientIp('203.0.113.10', 'secret-a');
  const h3 = hashClientIp('203.0.113.10', 'secret-b');
  assert.equal(h1.length, 64);
  assert.match(h1, /^[0-9a-f]{64}$/);
  assert.equal(h1, h2);
  assert.notEqual(h1, h3);
});

test('createWhatsAppTokenStore issues, verifies, expires, and rejects invalid tokens', () => {
  const store = createWhatsAppTokenStore(1000, 2);
  const t1 = store.issue(
    { name: 'Rina', inquiryType: 'freelance', services: ['Web'], message: 'Hello!' },
    100,
  );
  assert.equal(store.verify(t1, 500)?.name, 'Rina');
  assert.equal(store.verify('invalid-token-value-123', 500), null);
  assert.equal(store.verify(t1, 1200), null);
  assert.equal(store.size(), 0);
});

test('sanitizeHeaderLine strips control characters and clamps length', () => {
  assert.equal(sanitizeHeaderLine('Hello\r\nWorld\u0007!', 20), 'Hello World !');
  assert.equal(sanitizeHeaderLine('x'.repeat(50), 12).length, 12);
});

test('edgeSecurity signs, verifies, rejects tampered/expired tokens, and passes schema', async () => {
  const secret = 'test-signing-secret-at-least-32-chars!!';
  const token = await signWhatsAppToken(
    {
      name: 'Nadia\r\nClient',
      inquiryType: 'freelance',
      services: ['Full-Stack Development'],
      message: 'A'.repeat(200),
    },
    secret,
    1000,
    500,
  );

  // Fits within updated whatsappHandoffSchema limit
  assert.equal(whatsappHandoffSchema.safeParse({ token }).success, true);

  const verified = await verifyWhatsAppToken(token, secret, 900);
  assert.ok(verified);
  assert.equal(verified.name, 'Nadia Client');
  assert.equal(verified.inquiryType, 'freelance');

  // Rejects expired token
  assert.equal(await verifyWhatsAppToken(token, secret, 2000), null);
  // Rejects wrong secret
  assert.equal(await verifyWhatsAppToken(token, 'another-secret-with-enough-length-123', 900), null);
  // Rejects tampered signature
  const tampered = `${token.slice(0, -1)}${token.endsWith('A') ? 'B' : 'A'}`;
  assert.equal(await verifyWhatsAppToken(tampered, secret, 900), null);

  assert.equal(sanitizeSingleLine('Hi\r\nThere\u0000', 20), 'Hi There');
  const hex = await hmacHex('203.0.113.10', secret);
  assert.match(hex, /^[0-9a-f]{64}$/);
});


