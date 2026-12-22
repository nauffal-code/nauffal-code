// Pure logic helpers for Sandbox mini-apps (zero React/DOM coupling)

// 1. Tic Tac Toe
export type CellValue = 'X' | 'O' | null;
export const WIN_LINES: number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function evaluateTicTacToe(board: CellValue[]): {
  winner: 'X' | 'O' | null;
  winningLine: number[];
  isDraw: boolean;
} {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], winningLine: line, isDraw: false };
    }
  }
  const isDraw = board.every((cell) => cell !== null);
  return { winner: null, winningLine: [], isDraw };
}

export function pickCpuMove(board: CellValue[], cpuMark: 'X' | 'O' = 'O'): number {
  const humanMark = cpuMark === 'O' ? 'X' : 'O';
  const empty = board
    .map((v, i) => (v === null ? i : -1))
    .filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  // Win if possible
  for (const idx of empty) {
    const copy = [...board];
    copy[idx] = cpuMark;
    if (evaluateTicTacToe(copy).winner === cpuMark) return idx;
  }
  // Block human win
  for (const idx of empty) {
    const copy = [...board];
    copy[idx] = humanMark;
    if (evaluateTicTacToe(copy).winner === humanMark) return idx;
  }
  if (empty.includes(4)) return 4;
  const corners = [0, 2, 6, 8].filter((c) => empty.includes(c));
  if (corners.length > 0) return corners[0];
  return empty[0];
}

// 2. Snake Game
export interface Point {
  x: number;
  y: number;
}
export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export function isOppositeDirection(current: Direction, next: Direction): boolean {
  return (
    (current === 'UP' && next === 'DOWN') ||
    (current === 'DOWN' && next === 'UP') ||
    (current === 'LEFT' && next === 'RIGHT') ||
    (current === 'RIGHT' && next === 'LEFT')
  );
}

export function stepSnake(
  snake: Point[],
  direction: Direction,
  food: Point,
  gridSize: number,
): { snake: Point[]; ateFood: boolean; collided: boolean } {
  const head = snake[0];
  const delta =
    direction === 'UP'
      ? { x: 0, y: -1 }
      : direction === 'DOWN'
        ? { x: 0, y: 1 }
        : direction === 'LEFT'
          ? { x: -1, y: 0 }
          : { x: 1, y: 0 };

  const newHead = { x: head.x + delta.x, y: head.y + delta.y };

  if (
    newHead.x < 0 ||
    newHead.y < 0 ||
    newHead.x >= gridSize ||
    newHead.y >= gridSize
  ) {
    return { snake, ateFood: false, collided: true };
  }

  const ateFood = newHead.x === food.x && newHead.y === food.y;
  const bodyToCheck = ateFood ? snake : snake.slice(0, -1);
  if (bodyToCheck.some((seg) => seg.x === newHead.x && seg.y === newHead.y)) {
    return { snake, ateFood: false, collided: true };
  }

  const nextSnake = ateFood ? [newHead, ...snake] : [newHead, ...snake.slice(0, -1)];
  return { snake: nextSnake, ateFood, collided: false };
}

export function spawnFood(snake: Point[], gridSize: number, rng: () => number = Math.random): Point {
  const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
  const free: Point[] = [];
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      if (!occupied.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  const idx = Math.min(free.length - 1, Math.floor(rng() * free.length));
  return free[idx];
}

// 3. Memory Game
export interface MemoryCard {
  id: number;
  pairKey: string;
  label: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export function shuffleArray<T>(items: T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function createMemoryDeck(pairKeys: string[], rng: () => number = Math.random): MemoryCard[] {
  const raw = pairKeys.flatMap((key) => [
    { pairKey: key, label: key, isFlipped: false, isMatched: false },
    { pairKey: key, label: key, isFlipped: false, isMatched: false },
  ]);
  return shuffleArray(raw, rng).map((card, id) => ({ ...card, id }));
}

// 4. Color Flipper & WCAG Contrast Ratio
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function relativeLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const channels = [rgb.r, rgb.g, rgb.b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function pickReadableInk(bgHex: string): '#151515' | '#fafafa' {
  const contrastDark = getContrastRatio(bgHex, '#151515');
  const contrastLight = getContrastRatio(bgHex, '#fafafa');
  return contrastDark >= contrastLight ? '#151515' : '#fafafa';
}

export function generateRandomHex(rng: () => number = Math.random): string {
  const n = Math.floor(rng() * 0xffffff);
  return `#${n.toString(16).padStart(6, '0').toUpperCase()}`;
}

// 5. Grocery Bud CRUD
export interface GroceryEntry {
  id: string;
  name: string;
  completed: boolean;
}

export function addGroceryItem(list: GroceryEntry[], rawName: string, id: string): GroceryEntry[] {
  const name = rawName.trim();
  if (!name) return list;
  return [...list, { id, name, completed: false }];
}

export function updateGroceryItem(list: GroceryEntry[], id: string, rawName: string): GroceryEntry[] {
  const name = rawName.trim();
  if (!name) return list;
  return list.map((item) => (item.id === id ? { ...item, name } : item));
}

export function toggleGroceryItem(list: GroceryEntry[], id: string): GroceryEntry[] {
  return list.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item,
  );
}

export function removeGroceryItem(list: GroceryEntry[], id: string): GroceryEntry[] {
  return list.filter((item) => item.id !== id);
}
