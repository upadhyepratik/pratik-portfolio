"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Gamepad2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import {
  playSnakeEat,
  playSnakeGameOver,
  playSnakeMove,
  playSnakePause,
  playSnakeStart,
  playSnakeWin,
} from "@/utils/soundEngine";
import { useShell } from "@/components/desktop/ShellContext";

const GRID_COLS = 20;
const GRID_ROWS = 15;
const CELL_SIZE = 16;
const CANVAS_W = GRID_COLS * CELL_SIZE;
const CANVAS_H = GRID_ROWS * CELL_SIZE;
const BASE_TICK_MS = 300;
const MIN_TICK_MS = 120;
const HIGH_SCORE_KEY = "pratik-os-snake-best";

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type GameStatus = "idle" | "running" | "paused" | "gameover" | "won";

interface Point {
  x: number;
  y: number;
}

const OPPOSITE: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
};

const DELTA: Record<Direction, Point> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

function createInitialSnake(): Point[] {
  return [
    { x: 6, y: 7 },
    { x: 5, y: 7 },
    { x: 4, y: 7 },
  ];
}

function spawnFood(snake: Point[]): Point | null {
  const occupied = new Set(snake.map((segment) => `${segment.x},${segment.y}`));
  const open: Point[] = [];
  for (let y = 0; y < GRID_ROWS; y += 1) {
    for (let x = 0; x < GRID_COLS; x += 1) {
      if (!occupied.has(`${x},${y}`)) {
        open.push({ x, y });
      }
    }
  }
  if (open.length === 0) return null;
  const index = Math.floor(Math.random() * open.length);
  return open[index];
}

function readStoredBest(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(HIGH_SCORE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeStoredBest(score: number) {
  try {
    window.localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch {
    // Ignore restricted storage errors
  }
}

export function SnakeGameDialog() {
  const { snakeOpen, closeSnake } = useShell();
  const { theme } = useTheme();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const startBtnRef = useRef<HTMLButtonElement | null>(null);
  const snakeRef = useRef<Point[]>(createInitialSnake());
  const foodRef = useRef<Point | null>({ x: 13, y: 7 });
  const dirRef = useRef<Direction>("RIGHT");
  const queueRef = useRef<Direction[]>([]);
  const scoreRef = useRef(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [status, setStatus] = useState<GameStatus>("idle");
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Unused ref removed on cleanup below
  void audioCtxRef;

  const playGameSound = useCallback(
    (kind: "move" | "eat" | "start" | "pause" | "gameover" | "won") => {
      if (!soundEnabled) return;
      switch (kind) {
        case "move":
          playSnakeMove();
          break;
        case "eat":
          playSnakeEat();
          break;
        case "start":
          playSnakeStart();
          break;
        case "pause":
          playSnakePause();
          break;
        case "gameover":
          playSnakeGameOver();
          break;
        case "won":
          playSnakeWin();
          break;
      }
    },
    [soundEnabled],
  );

  const drawBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = window.getComputedStyle(document.documentElement);
    const bg = styles.getPropertyValue("--lcd-bg").trim() || "#8FA382";
    const px = styles.getPropertyValue("--lcd-pixel").trim() || "#1C2618";
    const grid =
      styles.getPropertyValue("--lcd-grid").trim() || "rgba(28,38,24,0.08)";

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Subtle dot/grid LCD matrix
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    for (let x = 1; x < GRID_COLS; x += 1) {
      ctx.beginPath();
      ctx.moveTo(x * CELL_SIZE + 0.5, 0);
      ctx.lineTo(x * CELL_SIZE + 0.5, CANVAS_H);
      ctx.stroke();
    }
    for (let y = 1; y < GRID_ROWS; y += 1) {
      ctx.beginPath();
      ctx.moveTo(0, y * CELL_SIZE + 0.5);
      ctx.lineTo(CANVAS_W, y * CELL_SIZE + 0.5);
      ctx.stroke();
    }

    // Food glyph (crisp pixel diamond)
    const food = foodRef.current;
    if (food) {
      const fx = food.x * CELL_SIZE;
      const fy = food.y * CELL_SIZE;
      ctx.fillStyle = px;
      ctx.fillRect(fx + 6, fy + 2, 4, 12);
      ctx.fillRect(fx + 2, fy + 6, 12, 4);
      ctx.fillStyle = bg;
      ctx.fillRect(fx + 6, fy + 6, 4, 4);
    }

    // Snake segments
    const snake = snakeRef.current;
    ctx.fillStyle = px;
    snake.forEach((seg, index) => {
      const sx = seg.x * CELL_SIZE;
      const sy = seg.y * CELL_SIZE;
      if (index === 0) {
        ctx.fillRect(sx + 1, sy + 1, CELL_SIZE - 2, CELL_SIZE - 2);
        // Subtle eye pixels for head direction
        ctx.fillStyle = bg;
        const d = dirRef.current;
        if (d === "RIGHT") {
          ctx.fillRect(sx + 10, sy + 4, 2, 2);
          ctx.fillRect(sx + 10, sy + 10, 2, 2);
        } else if (d === "LEFT") {
          ctx.fillRect(sx + 4, sy + 4, 2, 2);
          ctx.fillRect(sx + 4, sy + 10, 2, 2);
        } else if (d === "UP") {
          ctx.fillRect(sx + 4, sy + 4, 2, 2);
          ctx.fillRect(sx + 10, sy + 4, 2, 2);
        } else {
          ctx.fillRect(sx + 4, sy + 10, 2, 2);
          ctx.fillRect(sx + 10, sy + 10, 2, 2);
        }
        ctx.fillStyle = px;
      } else {
        ctx.fillRect(sx + 1, sy + 1, CELL_SIZE - 2, CELL_SIZE - 2);
      }
    });
  }, []);

  const resetGame = useCallback(
    (startImmediately: boolean) => {
      const initial = createInitialSnake();
      snakeRef.current = initial;
      foodRef.current = spawnFood(initial);
      dirRef.current = "RIGHT";
      queueRef.current = [];
      scoreRef.current = 0;
      setScore(0);
      setStatus(startImmediately ? "running" : "idle");
      requestAnimationFrame(drawBoard);
    },
    [drawBoard],
  );

  const enqueueDirection = useCallback(
    (next: Direction) => {
      const queue = queueRef.current;
      // Strict single-turn-per-tick guard prevents rapid double presses within
      // one tick from reversing back into the snake's own body.
      if (queue.length >= 1) return;
      const currentDir = dirRef.current;
      if (next === currentDir || OPPOSITE[currentDir] === next) return;
      queue.push(next);
      playGameSound("move");
    },
    [playGameSound],
  );

  // Load best score & focus controls when dialog opens
  useEffect(() => {
    if (!snakeOpen) return;
    const frame = window.requestAnimationFrame(() => {
      setBestScore(readStoredBest());
      drawBoard();
      startBtnRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [snakeOpen, drawBoard]);

  // Redraw immediately on theme changes while open
  useEffect(() => {
    if (!snakeOpen) return;
    const frame = window.requestAnimationFrame(drawBoard);
    return () => window.cancelAnimationFrame(frame);
  }, [theme, snakeOpen, drawBoard]);

  // Reset status cleanly when closed
  useEffect(() => {
    if (!snakeOpen) {
      const frame = window.requestAnimationFrame(() => {
        setStatus((prev) => (prev === "running" ? "paused" : prev));
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [snakeOpen]);

  // Game tick loop
  useEffect(() => {
    if (!snakeOpen || status !== "running") return;

    const level = Math.floor(score / 5) + 1;
    const tickMs = Math.max(MIN_TICK_MS, BASE_TICK_MS - (level - 1) * 20);

    const timer = window.setInterval(() => {
      const nextQueued = queueRef.current.shift();
      if (nextQueued && OPPOSITE[dirRef.current] !== nextQueued) {
        dirRef.current = nextQueued;
      }

      const delta = DELTA[dirRef.current];
      const current = snakeRef.current;
      const head = current[0];
      const nextHead: Point = { x: head.x + delta.x, y: head.y + delta.y };

      // Wall collision
      if (
        nextHead.x < 0 ||
        nextHead.x >= GRID_COLS ||
        nextHead.y < 0 ||
        nextHead.y >= GRID_ROWS
      ) {
        playGameSound("gameover");
        setStatus("gameover");
        return;
      }

      const food = foodRef.current;
      const eating =
        food !== null && nextHead.x === food.x && nextHead.y === food.y;

      // Tail moves out of the way on non-eating ticks
      const collisionBody = eating ? current : current.slice(0, -1);
      if (
        collisionBody.some(
          (seg) => seg.x === nextHead.x && seg.y === nextHead.y,
        )
      ) {
        playGameSound("gameover");
        setStatus("gameover");
        return;
      }

      const nextSnake = [nextHead, ...current];
      if (!eating) {
        nextSnake.pop();
      }
      snakeRef.current = nextSnake;

      if (eating) {
        const nextScore = scoreRef.current + 1;
        scoreRef.current = nextScore;
        setScore(nextScore);
        setBestScore((prev) => {
          if (nextScore > prev) {
            writeStoredBest(nextScore);
            return nextScore;
          }
          return prev;
        });

        const nextFood = spawnFood(nextSnake);
        foodRef.current = nextFood;
        if (!nextFood) {
          playGameSound("won");
          setStatus("won");
        } else {
          playGameSound("eat");
        }
      }

      drawBoard();
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [snakeOpen, status, score, drawBoard, playGameSound]);

  // Keyboard listener
  useEffect(() => {
    if (!snakeOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;
      if (key === "Escape") {
        event.preventDefault();
        closeSnake();
        return;
      }

      if (key === " " || key === "Spacebar") {
        event.preventDefault();
        if (status === "running") {
          setStatus("paused");
        } else if (status === "paused") {
          setStatus("running");
        } else {
          resetGame(true);
        }
        return;
      }

      let mapped: Direction | null = null;
      if (key === "ArrowUp" || key === "w" || key === "W") mapped = "UP";
      else if (key === "ArrowDown" || key === "s" || key === "S")
        mapped = "DOWN";
      else if (key === "ArrowLeft" || key === "a" || key === "A")
        mapped = "LEFT";
      else if (key === "ArrowRight" || key === "d" || key === "D")
        mapped = "RIGHT";

      if (mapped) {
        event.preventDefault();
        if (status === "idle") {
          enqueueDirection(mapped);
          setStatus("running");
        } else if (status === "running") {
          enqueueDirection(mapped);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [snakeOpen, status, closeSnake, resetGame, enqueueDirection]);

  if (!snakeOpen) return null;

  const handlePrimaryAction = () => {
    if (status === "running") {
      playGameSound("pause");
      setStatus("paused");
    } else if (status === "paused") {
      playGameSound("start");
      setStatus("running");
    } else {
      playGameSound("start");
      resetGame(true);
    }
  };

  const handleDpad = (direction: Direction) => {
    if (status === "idle") {
      enqueueDirection(direction);
      setStatus("running");
      return;
    }
    if (status === "running") {
      enqueueDirection(direction);
    }
  };

  const speedLevel = Math.min(10, Math.floor(score / 5) + 1);

  return (
    <div
      data-sound-scope="snake"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/48 p-3 sm:p-4"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) closeSnake();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="snake-dialog-title"
        className="os-window flex max-h-[calc(100dvh-20px)] w-full max-w-[420px] flex-col overflow-hidden rounded-[4px]"
      >
        {/* Titlebar */}
        <div className="os-titlebar flex h-9 items-center justify-between px-2.5 select-none">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-4 w-4" />
            <h2 id="snake-dialog-title" className="text-[13px] font-bold">
              LCD Snake — snake.exe
            </h2>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
              title={soundEnabled ? "Sound on" : "Sound off"}
              className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-white/25 text-white"
              style={{ backgroundColor: "var(--titlebar-control-bg)" }}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={closeSnake}
              aria-label="Close LCD Snake"
              className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] border border-white/30 text-white"
              style={{ backgroundColor: "var(--titlebar-close-bg)" }}
            >
              <X className="h-3.5 w-3.5" strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Readout strip */}
        <div
          className="flex items-center justify-between border-b px-3.5 py-2 font-mono text-[11px] tabular-nums"
          style={{
            backgroundColor: "var(--surface-subtle)",
            borderColor: "var(--window-border-inner)",
            color: "var(--text-main)",
          }}
        >
          <span>
            SCORE <strong>{String(score).padStart(3, "0")}</strong>
          </span>
          <span>
            BEST <strong>{String(bestScore).padStart(3, "0")}</strong>
          </span>
          <span>
            LVL <strong>{speedLevel}</strong>
          </span>
        </div>

        {/* LCD Canvas viewport & ergonomic controls */}
        <div className="space-y-3 overflow-y-auto p-3.5">
          {/* Dedicated Start / Pause / Reset control bar */}
          <div className="flex items-center gap-2">
            <button
              ref={startBtnRef}
              type="button"
              onClick={handlePrimaryAction}
              className="os-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-[2px] px-3 py-2 text-xs font-semibold"
            >
              {status === "running" ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Pause
                </>
              ) : status === "paused" ? (
                <>
                  <Play className="h-3.5 w-3.5" /> Resume
                </>
              ) : status === "idle" ? (
                <>
                  <Play className="h-3.5 w-3.5" /> Start Game
                </>
              ) : (
                <>
                  <RotateCcw className="h-3.5 w-3.5" /> Play Again
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                playGameSound("pause");
                resetGame(false);
              }}
              className="os-btn inline-flex items-center justify-center gap-1.5 rounded-[2px] px-3.5 py-2 text-xs font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>

          <div
            className="relative mx-auto w-full max-w-[360px] overflow-hidden border-[3px]"
            style={{
              borderColor: "var(--lcd-bezel)",
              backgroundColor: "var(--lcd-bg)",
            }}
          >
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              aria-label="LCD Snake game board"
              className="block aspect-[4/3] w-full [image-rendering:pixelated]"
            />

            {status === "idle" ? (
              <div className="pointer-events-none absolute right-0 bottom-2 left-0 flex justify-center">
                <span
                  className="rounded-[2px] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-[0.04em]"
                  style={{
                    backgroundColor: "rgba(18, 26, 17, 0.82)",
                    color: "#E8FAD8",
                  }}
                >
                  Press Start or any Arrow / WASD key
                </span>
              </div>
            ) : null}

            {status === "paused" || status === "gameover" || status === "won" ? (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-4 text-center"
                style={{ backgroundColor: "rgba(12, 18, 12, 0.62)" }}
              >
                <p className="font-mono text-sm font-bold tracking-[0.1em] text-[#E6F4DC] uppercase">
                  {status === "paused"
                    ? "Paused"
                    : status === "won"
                      ? "Board Complete"
                      : "Game Over"}
                </p>
                <p className="font-mono text-[11px] text-[#CDE2BF]">
                  {status === "paused"
                    ? "Press Space or Resume to continue"
                    : `Final score: ${score} · Best: ${bestScore}`}
                </p>
              </div>
            ) : null}
          </div>

          {/* Touch D-pad */}
          <div
            aria-label="Direction controls"
            className="mx-auto grid w-[164px] grid-cols-3 gap-1.5"
          >
            <div />
            <button
              type="button"
              onClick={() => handleDpad("UP")}
              aria-label="Move up"
              className="os-btn flex h-11 w-full items-center justify-center rounded-[2px]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <div />
            <button
              type="button"
              onClick={() => handleDpad("LEFT")}
              aria-label="Move left"
              className="os-btn flex h-11 w-full items-center justify-center rounded-[2px]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleDpad("DOWN")}
              aria-label="Move down"
              className="os-btn flex h-11 w-full items-center justify-center rounded-[2px]"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleDpad("RIGHT")}
              aria-label="Move right"
              className="os-btn flex h-11 w-full items-center justify-center rounded-[2px]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <p
            className="text-center font-mono text-[10.5px]"
            style={{ color: "var(--text-muted)" }}
          >
            Arrows / WASD · Space: pause/restart · Esc: close
          </p>
        </div>
      </div>
    </div>
  );
}
