/**
 * Lightweight Web Audio synthesizer for Pratik OS.
 *
 * Provides two completely distinct sound families:
 *   1. Retro mechanical mouse micro-switch click (`playUiClick`) for OS chrome,
 *      navigation shortcuts, Start Menu, taskbar, CTAs, and social links.
 *   2. Retro arcade tone blips (`playSnake*`) reserved exclusively for the
 *      LCD Snake game so gameplay inputs never sound like UI clicks.
 *
 * Lazily unlocks AudioContext on the first user gesture to respect browser
 * autoplay policies without throwing errors in restricted environments.
 */

let sharedCtx: AudioContext | null = null;
let lastClickMs = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtor) return null;
    if (!sharedCtx) {
      sharedCtx = new AudioCtor();
    }
    if (sharedCtx.state === "suspended") {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

/**
 * Crisp, quiet retro mechanical mouse click (short bandpassed transient).
 */
export function playUiClick(): void {
  const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
  // Prevent double-triggering within a single click event bubble
  if (nowMs - lastClickMs < 35) return;
  lastClickMs = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    // Tiny noise burst mimicking a tactile micro-switch snap
    const sampleCount = Math.floor(ctx.sampleRate * 0.012);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      const env = Math.exp(-i / (sampleCount * 0.24));
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2400, now);
    filter.Q.setValueAtTime(1.8, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.014);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.015);
  } catch {
    // Ignore audio synthesis errors
  }
}

function playTone(
  type: OscillatorType,
  startFreq: number,
  endFreq: number,
  durationSec: number,
  volume: number,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + durationSec);
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  } catch {
    // Ignore audio errors
  }
}

/** Distinct subtle arcade blip for Snake directional turns and inputs. */
export function playSnakeMove(): void {
  playTone("triangle", 340, 290, 0.032, 0.045);
}

/** Distinct ascending chirp when Snake eats food. */
export function playSnakeEat(): void {
  playTone("square", 520, 780, 0.075, 0.045);
}

/** Distinct start confirmation blip. */
export function playSnakeStart(): void {
  playTone("square", 392, 587, 0.09, 0.045);
}

/** Distinct pause/reset blip. */
export function playSnakePause(): void {
  playTone("triangle", 440, 330, 0.065, 0.045);
}

/** Distinct descending tone on game over. */
export function playSnakeGameOver(): void {
  playTone("sawtooth", 260, 110, 0.22, 0.05);
}

/** Distinct celebratory tone on full-board completion. */
export function playSnakeWin(): void {
  playTone("square", 523, 880, 0.24, 0.05);
}
