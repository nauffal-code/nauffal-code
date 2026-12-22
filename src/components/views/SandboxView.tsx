import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Pencil,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  addGroceryItem,
  createMemoryDeck,
  evaluateTicTacToe,
  generateRandomHex,
  getContrastRatio,
  hexToRgb,
  isOppositeDirection,
  pickCpuMove,
  pickReadableInk,
  removeGroceryItem,
  spawnFood,
  stepSnake,
  toggleGroceryItem,
  updateGroceryItem,
  type CellValue,
  type Direction,
  type GroceryEntry,
  type MemoryCard,
  type Point,
} from '../../utils/sandboxLogic';

interface SandboxViewProps {
  slug: string;
  onNavigate: (path: string) => void;
}

const SANDBOX_LINKS = [
  { slug: 'tictactoe', label: 'Tic Tac Toe' },
  { slug: 'snake', label: 'Snake' },
  { slug: 'memory', label: 'Memory Card' },
  { slug: 'color-flipper', label: 'Color Flipper' },
  { slug: 'grocery-bud', label: 'Grocery Bud' },
];

// --- 1. Tic Tac Toe ---
function TicTacToeGame() {
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [vsCpu, setVsCpu] = useState(true);
  const [score, setScore] = useState({ X: 0, O: 0, draw: 0 });
  const cpuTimerRef = useRef<number | null>(null);

  const result = evaluateTicTacToe(board);

  const clearCpuTimer = () => {
    if (cpuTimerRef.current !== null) {
      window.clearTimeout(cpuTimerRef.current);
      cpuTimerRef.current = null;
    }
  };

  useEffect(() => clearCpuTimer, []);

  const applyMove = (nextBoard: CellValue[], moveMark: 'X' | 'O') => {
    const evalRes = evaluateTicTacToe(nextBoard);
    setBoard(nextBoard);
    if (evalRes.winner) {
      setScore((prev) => ({ ...prev, [evalRes.winner!]: prev[evalRes.winner!] + 1 }));
    } else if (evalRes.isDraw) {
      setScore((prev) => ({ ...prev, draw: prev.draw + 1 }));
    } else {
      setIsXNext(moveMark === 'O');
    }
    return evalRes;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || result.winner || result.isDraw) return;
    if (vsCpu && !isXNext) return;
    const mark: 'X' | 'O' = isXNext ? 'X' : 'O';
    const next = [...board];
    next[index] = mark;
    const evalRes = applyMove(next, mark);

    if (vsCpu && !evalRes.winner && !evalRes.isDraw && mark === 'X') {
      const cpuIdx = pickCpuMove(next, 'O');
      if (cpuIdx !== -1) {
        const cpuBoard = [...next];
        cpuBoard[cpuIdx] = 'O';
        clearCpuTimer();
        cpuTimerRef.current = window.setTimeout(() => {
          cpuTimerRef.current = null;
          applyMove(cpuBoard, 'O');
        }, 220);
      }
    }
  };

  const resetRound = () => {
    clearCpuTimer();
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg bg-[#f6f3f4] p-1 text-sm">
          <button
            type="button"
            onClick={() => {
              setVsCpu(true);
              resetRound();
            }}
            className={`rounded-md px-3 py-1.5 font-medium ${vsCpu ? 'bg-white text-[#2a2d3e] shadow-sm' : 'text-[#555b6e]'}`}
          >
            Vs Computer
          </button>
          <button
            type="button"
            onClick={() => {
              setVsCpu(false);
              resetRound();
            }}
            className={`rounded-md px-3 py-1.5 font-medium ${!vsCpu ? 'bg-white text-[#2a2d3e] shadow-sm' : 'text-[#555b6e]'}`}
          >
            2 Players
          </button>
        </div>

        <button
          type="button"
          onClick={resetRound}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#e4e6eb] bg-white px-3.5 py-1.5 text-sm font-semibold text-[#2a2d3e] hover:border-[#2a2d3e]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Restart</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center text-sm">
        <div className="rounded-lg border border-[#e4e6eb] bg-white py-2.5">
          <p className="text-xs text-[#555b6e]">Player X</p>
          <p className="font-heading text-lg font-bold text-[#0a66c2] tabular-nums">{score.X}</p>
        </div>
        <div className="rounded-lg border border-[#e4e6eb] bg-white py-2.5">
          <p className="text-xs text-[#555b6e]">Draws</p>
          <p className="font-heading text-lg font-bold text-[#555b6e] tabular-nums">{score.draw}</p>
        </div>
        <div className="rounded-lg border border-[#e4e6eb] bg-white py-2.5">
          <p className="text-xs text-[#555b6e]">{vsCpu ? 'CPU (O)' : 'Player O'}</p>
          <p className="font-heading text-lg font-bold text-[#2f855a] tabular-nums">{score.O}</p>
        </div>
      </div>

      <p className="text-center text-sm font-semibold text-[#2a2d3e]" aria-live="polite">
        {result.winner
          ? `Winner: ${result.winner}`
          : result.isDraw
            ? 'Round ended in a draw'
            : `Turn: Player ${isXNext ? 'X' : 'O'}`}
      </p>

      <div className="grid grid-cols-3 gap-2.5">
        {board.map((cell, idx) => {
          const isWinCell = result.winningLine.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleCellClick(idx)}
              aria-label={`Cell ${idx + 1}${cell ? `, occupied by ${cell}` : ', empty'}`}
              className={`flex aspect-square items-center justify-center rounded-xl border font-heading text-4xl font-bold transition-colors ${
                isWinCell
                  ? 'border-[#2f855a] bg-[#2f855a]/10'
                  : 'border-[#e4e6eb] bg-white hover:bg-[#f6f3f4]'
              } ${cell === 'X' ? 'text-[#0a66c2]' : 'text-[#2f855a]'}`}
            >
              {cell}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// --- 2. Snake Game ---
const GRID_SIZE = 16;

function SnakeGame() {
  const initialSnake: Point[] = [
    { x: 6, y: 8 },
    { x: 5, y: 8 },
    { x: 4, y: 8 },
  ];

  const [snake, setSnake] = useState<Point[]>(initialSnake);
  const [food, setFood] = useState<Point>({ x: 11, y: 8 });
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem('nauffal_snake_best') || 0);
    } catch {
      return 0;
    }
  });
  const dirRef = useRef<Direction>('RIGHT');
  const foodRef = useRef<Point>(food);
  foodRef.current = food;

  const changeDirection = (next: Direction) => {
    if (!isOppositeDirection(dirRef.current, next)) {
      dirRef.current = next;
    }
  };

  useEffect(() => {
    if (!running || gameOver) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') changeDirection('UP');
      if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') changeDirection('DOWN');
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') changeDirection('LEFT');
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') changeDirection('RIGHT');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [running, gameOver]);

  useEffect(() => {
    if (!running || gameOver) return;
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const step = stepSnake(prev, dirRef.current, foodRef.current, GRID_SIZE);
        if (step.collided) {
          setGameOver(true);
          setRunning(false);
          return prev;
        }
        if (step.ateFood) {
          setScore((s) => {
            const nextScore = s + 10;
            if (nextScore > best) {
              setBest(nextScore);
              try {
                localStorage.setItem('nauffal_snake_best', String(nextScore));
              } catch {
                // ignore
              }
            }
            return nextScore;
          });
          setFood(spawnFood(step.snake, GRID_SIZE));
        }
        return step.snake;
      });
    }, 150);
    return () => window.clearInterval(id);
  }, [running, gameOver, best]);

  const restart = () => {
    dirRef.current = 'RIGHT';
    setSnake(initialSnake);
    setFood({ x: 11, y: 8 });
    setScore(0);
    setGameOver(false);
    setRunning(true);
  };

  return (
    <div className="mx-auto max-w-md space-y-5">
      <div className="flex items-center justify-between text-sm">
        <div className="space-x-4 tabular-nums">
          <span className="font-semibold text-[#2a2d3e]">Score: {score}</span>
          <span className="text-[#555b6e]">Best: {best}</span>
        </div>
        <div className="flex items-center gap-2">
          {!gameOver && (
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="rounded-lg bg-[#0a66c2] px-4 py-1.5 font-semibold text-white hover:bg-[#084e96]"
            >
              {running ? 'Pause' : score === 0 ? 'Start' : 'Resume'}
            </button>
          )}
          <button
            type="button"
            onClick={restart}
            className="rounded-lg border border-[#e4e6eb] bg-white px-3.5 py-1.5 font-semibold text-[#2a2d3e] hover:border-[#2a2d3e]"
          >
            {gameOver ? 'Play Again' : 'Reset'}
          </button>
        </div>
      </div>

      {gameOver && (
        <p className="text-center text-sm font-semibold text-[#c53030]" role="status">
          Game Over — Final score: {score}
        </p>
      )}

      <div
        className="grid aspect-square w-full overflow-hidden rounded-xl border border-[#e4e6eb] bg-white"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
        aria-label="Snake game board"
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
          const x = idx % GRID_SIZE;
          const y = Math.floor(idx / GRID_SIZE);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isBody = snake.slice(1).some((s) => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div
              key={idx}
              className={`border-[0.5px] border-[#f1f2f5] ${
                isHead
                  ? 'bg-[#0a66c2]'
                  : isBody
                    ? 'bg-[#2a2d3e]'
                    : isFood
                      ? 'bg-[#2f855a] rounded-full scale-75'
                      : ''
              }`}
            />
          );
        })}
      </div>

      {/* Touch controls for mobile */}
      <div className="mx-auto grid w-44 grid-cols-3 gap-2">
        <div />
        <button
          type="button"
          onClick={() => changeDirection('UP')}
          aria-label="Move up"
          className="flex h-11 items-center justify-center rounded-lg border border-[#e4e6eb] bg-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <div />
        <button
          type="button"
          onClick={() => changeDirection('LEFT')}
          aria-label="Move left"
          className="flex h-11 items-center justify-center rounded-lg border border-[#e4e6eb] bg-white"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => changeDirection('DOWN')}
          aria-label="Move down"
          className="flex h-11 items-center justify-center rounded-lg border border-[#e4e6eb] bg-white"
        >
          <ArrowDown className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => changeDirection('RIGHT')}
          aria-label="Move right"
          className="flex h-11 items-center justify-center rounded-lg border border-[#e4e6eb] bg-white"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// --- 3. Memory Card Game ---
const MEMORY_PAIRS = ['JS', 'TS', 'PY', 'SQL', 'API', 'DOM', 'CSS', 'GIT'];

function MemoryGame() {
  const [cards, setCards] = useState<MemoryCard[]>(() => createMemoryDeck(MEMORY_PAIRS));
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const flipTimerRef = useRef<number | null>(null);

  const clearFlipTimer = () => {
    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }
  };

  useEffect(() => clearFlipTimer, []);

  const allMatched = cards.every((c) => c.isMatched);

  const reset = () => {
    clearFlipTimer();
    setCards(createMemoryDeck(MEMORY_PAIRS));
    setFlippedIds([]);
    setMoves(0);
    setLocked(false);
  };

  const handleFlip = (id: number) => {
    if (locked) return;
    const card = cards.find((c) => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    const updated = cards.map((c) => (c.id === id ? { ...c, isFlipped: true } : c));
    const nextFlipped = [...flippedIds, id];
    setCards(updated);
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstId, secondId] = nextFlipped;
      const first = updated.find((c) => c.id === firstId)!;
      const second = updated.find((c) => c.id === secondId)!;

      if (first.pairKey === second.pairKey) {
        setCards((prev) =>
          prev.map((c) =>
            c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c,
          ),
        );
        setFlippedIds([]);
      } else {
        setLocked(true);
        clearFlipTimer();
        flipTimerRef.current = window.setTimeout(() => {
          flipTimerRef.current = null;
          setCards((prev) =>
            prev.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c,
            ),
          );
          setFlippedIds([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-[#2a2d3e] tabular-nums">Moves: {moves}</span>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#e4e6eb] bg-white px-3.5 py-1.5 font-semibold text-[#2a2d3e] hover:border-[#2a2d3e]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Shuffle</span>
        </button>
      </div>

      {allMatched && (
        <p className="text-center text-sm font-semibold text-[#2f855a]" role="status">
          Completed in {moves} moves!
        </p>
      )}

      <div className="grid grid-cols-4 gap-2.5">
        {cards.map((card) => {
          const revealed = card.isFlipped || card.isMatched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(card.id)}
              aria-label={revealed ? card.label : 'Hidden memory card'}
              className={`flex aspect-square items-center justify-center rounded-xl border font-heading text-base font-bold transition-colors ${
                card.isMatched
                  ? 'border-[#2f855a] bg-[#2f855a]/10 text-[#2f855a]'
                  : revealed
                    ? 'border-[#0a66c2] bg-white text-[#0a66c2]'
                    : 'border-[#e4e6eb] bg-[#2a2d3e] text-white/40 hover:bg-[#363a4f]'
              }`}
            >
              {revealed ? card.label : '?'}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// --- 4. Color Flipper ---
function ColorFlipper() {
  const [hex, setHex] = useState('#0A66C2');
  const [history, setHistory] = useState<string[]>(['#0A66C2', '#2A2D3E', '#2F855A']);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const rgb = hexToRgb(hex);
  const ink = pickReadableInk(hex);
  const contrastWhite = getContrastRatio(hex, '#FFFFFF');
  const contrastDark = getContrastRatio(hex, '#151515');

  const rollColor = () => {
    const next = generateRandomHex();
    setHex(next);
    setHistory((prev) => [next, ...prev.filter((c) => c !== next)].slice(0, 6));
  };

  const copyHex = async () => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg space-y-5">
      <div
        className="flex flex-col items-center justify-center rounded-xl border border-[#e4e6eb] p-10 text-center transition-colors duration-200"
        style={{ backgroundColor: hex, color: ink }}
      >
        <p className="text-xs font-medium opacity-80">Generated Color</p>
        <p className="mt-1 font-heading text-4xl font-bold tracking-tight tabular-nums">{hex}</p>
        {rgb && (
          <p className="mt-1 text-sm opacity-85 tabular-nums">
            rgb({rgb.r}, {rgb.g}, {rgb.b})
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={rollColor}
            className="min-h-[42px] rounded-lg bg-white/95 px-5 py-2 text-sm font-semibold text-[#151515] hover:bg-white"
          >
            Generate New Color
          </button>
          <button
            type="button"
            onClick={copyHex}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-current/30 px-4 py-2 text-sm font-semibold"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied' : 'Copy Hex'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-center text-sm">
        <div className="rounded-xl border border-[#e4e6eb] bg-white p-4">
          <p className="text-xs text-[#555b6e]">Contrast vs. White</p>
          <p className="mt-1 font-heading text-xl font-bold text-[#2a2d3e] tabular-nums">
            {contrastWhite}:1
          </p>
          <p className="text-xs text-[#555b6e]">{contrastWhite >= 4.5 ? 'AA Pass' : 'Below AA'}</p>
        </div>
        <div className="rounded-xl border border-[#e4e6eb] bg-white p-4">
          <p className="text-xs text-[#555b6e]">Contrast vs. Dark Ink</p>
          <p className="mt-1 font-heading text-xl font-bold text-[#2a2d3e] tabular-nums">
            {contrastDark}:1
          </p>
          <p className="text-xs text-[#555b6e]">{contrastDark >= 4.5 ? 'AA Pass' : 'Below AA'}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[#555b6e]">History:</span>
        {history.map((swatch) => (
          <button
            key={swatch}
            type="button"
            onClick={() => setHex(swatch)}
            aria-label={`Select color ${swatch}`}
            className="h-8 w-8 rounded-md border border-[#e4e6eb]"
            style={{ backgroundColor: swatch }}
          />
        ))}
      </div>
    </div>
  );
}

// --- 5. Grocery Bud ---
const GROCERY_KEY = 'nauffal_grocery_bud_v2';

function parseGroceryEntries(raw: string | null): GroceryEntry[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is GroceryEntry => {
        if (!item || typeof item !== 'object') return false;
        const entry = item as Record<string, unknown>;
        return (
          typeof entry.id === 'string' &&
          typeof entry.name === 'string' &&
          typeof entry.completed === 'boolean'
        );
      })
      .slice(0, 200);
  } catch {
    return [];
  }
}

function GroceryBud() {
  const [items, setItems] = useState<GroceryEntry[]>(() => {
    try {
      return parseGroceryEntries(localStorage.getItem(GROCERY_KEY));
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(GROCERY_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim()) {
      setFeedback('Please enter an item name.');
      return;
    }
    if (editingId) {
      setItems((prev) => updateGroceryItem(prev, editingId, input));
      setEditingId(null);
      setFeedback('Item updated.');
    } else {
      setItems((prev) => addGroceryItem(prev, input, `${Date.now()}`));
      setFeedback('Item added to list.');
    }
    setInput('');
  };

  const remaining = items.filter((i) => !i.completed).length;

  return (
    <div className="mx-auto max-w-md space-y-5">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <label htmlFor="grocery-input" className="sr-only">
          Grocery item
        </label>
        <input
          id="grocery-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. Fresh milk, rice, eggs..."
          className="min-h-[44px] flex-1 rounded-lg border border-[#e4e6eb] bg-white px-3.5 text-sm"
        />
        <button
          type="submit"
          className="min-h-[44px] whitespace-nowrap rounded-lg bg-[#0a66c2] px-5 text-sm font-semibold text-white hover:bg-[#084e96]"
        >
          {editingId ? 'Save' : 'Add'}
        </button>
      </form>

      {feedback && (
        <p className="text-xs font-medium text-[#2f855a]" role="status">
          {feedback}
        </p>
      )}

      {items.length === 0 ? (
        <div className="rounded-xl border border-[#e4e6eb] bg-white py-10 text-center text-sm text-[#555b6e]">
          Your list is empty. Add your first item above.
        </div>
      ) : (
        <div className="space-y-3">
          <ul className="divide-y divide-[#e4e6eb] overflow-hidden rounded-xl border border-[#e4e6eb] bg-white">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <label className="flex flex-1 cursor-pointer items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => setItems((prev) => toggleGroceryItem(prev, item.id))}
                    className="h-4 w-4 accent-[#2f855a]"
                  />
                  <span className={item.completed ? 'text-[#555b6e] line-through' : 'text-[#151515]'}>
                    {item.name}
                  </span>
                </label>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Edit ${item.name}`}
                    onClick={() => {
                      setEditingId(item.id);
                      setInput(item.name);
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#555b6e] hover:bg-[#f6f3f4] hover:text-[#151515]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${item.name}`}
                    onClick={() => {
                      setItems((prev) => removeGroceryItem(prev, item.id));
                      setFeedback('Item removed.');
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#555b6e] hover:bg-[#c53030]/10 hover:text-[#c53030]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between text-xs text-[#555b6e]">
            <span className="tabular-nums">{remaining} remaining</span>
            <button
              type="button"
              onClick={() => {
                setItems([]);
                setFeedback('List cleared.');
              }}
              className="font-semibold text-[#c53030] hover:underline"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function SandboxView({ slug, onNavigate }: SandboxViewProps) {
  const activeMeta = SANDBOX_LINKS.find((l) => l.slug === slug) ?? SANDBOX_LINKS[0];

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 lg:py-16">
      <a
        href="/projects?category=sandbox"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/projects?category=sandbox');
        }}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#555b6e] transition-colors hover:text-[#0a66c2]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Sandbox</span>
      </a>

      <div className="mt-6">
        <p className="text-sm font-medium text-[#2f855a]">Sandbox / Experiment</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#2a2d3e]">
          {activeMeta.label}
        </h1>
      </div>

      {/* Quick switcher */}
      <nav
        aria-label="Sandbox apps"
        className="mt-6 flex flex-wrap gap-1 rounded-lg bg-[#f6f3f4] p-1"
      >
        {SANDBOX_LINKS.map((item) => (
          <a
            key={item.slug}
            href={`/sandbox/${item.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/sandbox/${item.slug}`);
            }}
            className={`min-h-[38px] whitespace-nowrap rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
              activeMeta.slug === item.slug
                ? 'bg-white text-[#2a2d3e] shadow-sm'
                : 'text-[#555b6e] hover:text-[#151515]'
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="mt-8 rounded-xl border border-[#e4e6eb] bg-[#fafafa] p-6 sm:p-10">
        {activeMeta.slug === 'tictactoe' && <TicTacToeGame />}
        {activeMeta.slug === 'snake' && <SnakeGame />}
        {activeMeta.slug === 'memory' && <MemoryGame />}
        {activeMeta.slug === 'color-flipper' && <ColorFlipper />}
        {activeMeta.slug === 'grocery-bud' && <GroceryBud />}
      </div>
    </div>
  );
}
