import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const TOTAL_FRAMES = 175;
const FRAME_PATHS: readonly string[] = Array.from(
  { length: TOTAL_FRAMES },
  (_, idx) => `/bg-frames/frame-${String(idx + 1).padStart(3, '0')}.webp`
);

// 40ms per frame (25fps, 7.0s full 175-frame cycle) paired with 60fps cosine-eased
// sub-frame blending gives normal playback speed with a smooth luxury shimmer.
const FRAME_DURATION_MS = 40;

/**
 * Draws an image onto a canvas covering the full viewport while preserving aspect ratio.
 */
function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
  alpha = 1
): void {
  const imgWidth = img.naturalWidth || 800;
  const imgHeight = img.naturalHeight || 457;
  const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
  const drawW = imgWidth * scale;
  const drawH = imgHeight * scale;
  const offsetX = (canvasWidth - drawW) * 0.5;
  const offsetY = (canvasHeight - drawH) * 0.5;

  ctx.globalAlpha = alpha;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Layer 1 & Layer 2: Permanent 175-frame HTML Canvas animated jewellery background
 * with bright crystal-clear rendering and a light radial contrast vignette.
 *
 * - Mounted once at application root.
 * - Independent of scroll position and React re-renders.
 * - Preloads all 175 frames client-side after hydration without blocking render.
 * - Seamlessly loops frame 175 back into frame 1 forever at normal 25fps speed.
 */
export const BackgroundAnimation: React.FC = React.memo(() => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedElapsedRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const pausedRef = useRef<boolean>(false);

  const [firstFrameReady, setFirstFrameReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    pausedRef.current = isPaused;
    if (!isPaused && startTimeRef.current) {
      // Shift startTime so resuming continues smoothly from where it paused
      startTimeRef.current = performance.now() - pausedElapsedRef.current;
    }
  }, [isPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let cancelled = false;
    lastDrawnFrameRef.current = -1;

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnFrameRef.current = -1;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const renderLoop = (timestamp: number) => {
      if (cancelled) return;

      const frames = framesRef.current;
      const width = window.innerWidth;
      const height = window.innerHeight;

      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      if (!pausedRef.current) {
        const elapsed = timestamp - startTimeRef.current;
        pausedElapsedRef.current = elapsed;
        const totalCycleMs = TOTAL_FRAMES * FRAME_DURATION_MS;
        const cyclePos = (elapsed % totalCycleMs) / FRAME_DURATION_MS;

        const frameIdx = Math.floor(cyclePos) % TOTAL_FRAMES;
        const nextIdx = (frameIdx + 1) % TOTAL_FRAMES;
        const rawBlend = cyclePos - Math.floor(cyclePos);
        // Smooth cosine ease for silky frame-to-frame shimmer without abrupt jumps
        const smoothBlend = 0.5 - 0.5 * Math.cos(Math.PI * rawBlend);

        const currentImg = frames[frameIdx];
        const nextImg = frames[nextIdx];

        if (currentImg && currentImg.complete && currentImg.naturalWidth > 0) {
          drawImageCover(ctx, currentImg, width, height, 1);
          if (nextImg && nextImg.complete && nextImg.naturalWidth > 0 && smoothBlend > 0.01) {
            drawImageCover(ctx, nextImg, width, height, smoothBlend);
          }
          ctx.globalAlpha = 1;
          lastDrawnFrameRef.current = frameIdx;
        } else {
          // Use the nearest already-decoded frame until target frame arrives
          for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
            const fallbackIdx = (frameIdx - offset + TOTAL_FRAMES) % TOTAL_FRAMES;
            const fallbackImg = frames[fallbackIdx];
            if (fallbackImg && fallbackImg.complete && fallbackImg.naturalWidth > 0) {
              if (lastDrawnFrameRef.current !== fallbackIdx) {
                drawImageCover(ctx, fallbackImg, width, height, 1);
                lastDrawnFrameRef.current = fallbackIdx;
              }
              break;
            }
          }
        }
      }

      rafRef.current = window.requestAnimationFrame(renderLoop);
    };

    let firstPainted = false;
    const loadFrame = (index: number, onDone?: () => void) => {
      if (cancelled) return;
      const existing = framesRef.current[index];
      if (existing && existing.complete && existing.naturalWidth > 0) {
        if (!firstPainted) {
          firstPainted = true;
          setFirstFrameReady(true);
        }
        onDone?.();
        return;
      }

      const img = new Image();
      img.decoding = 'async';
      img.src = FRAME_PATHS[index];
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[index] = img;
        if (!firstPainted) {
          firstPainted = true;
          setFirstFrameReady(true);
        }
        onDone?.();
      };
      img.onerror = () => {
        if (!cancelled) onDone?.();
      };
    };

    // Start RAF immediately, load frame 1 right away, then stream remaining frames in order
    rafRef.current = window.requestAnimationFrame(renderLoop);
    loadFrame(0);
    let nextToQueue = 1;
    const PRELOAD_CONCURRENCY = 6;
    const pumpQueue = () => {
      if (cancelled || nextToQueue >= TOTAL_FRAMES) return;
      const idx = nextToQueue;
      nextToQueue += 1;
      loadFrame(idx, pumpQueue);
    };
    const preloadTimer = window.setTimeout(() => {
      for (let i = 0; i < PRELOAD_CONCURRENCY; i += 1) {
        pumpQueue();
      }
    }, 10);

    return () => {
      cancelled = true;
      window.clearTimeout(preloadTimer);
      window.removeEventListener('resize', resizeCanvas);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  return (
    <>
      {/* Layer 1: Permanent Fixed 175-Frame Jewellery Canvas (Brightened & Smooth) */}
      <div
        aria-hidden="true"
        data-testid="astreon-permanent-background"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0a0806]"
      >
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            firstFrameReady ? 'opacity-0' : 'opacity-100'
          }`}
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(212, 175, 55, 0.32) 0%, rgba(28, 22, 14, 0.88) 55%, #0a0806 100%)',
          }}
        />
        <canvas
          ref={canvasRef}
          className={`block h-full w-full transition-opacity duration-500 ${
            firstFrameReady ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            filter: 'brightness(1.26) contrast(1.06) saturate(1.12)',
          }}
        />
      </div>

      {/* Layer 2: Light Translucent Vignette (Keeps Background Bright & Visible) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(6, 5, 8, 0.08) 0%, rgba(6, 5, 8, 0.24) 60%, rgba(4, 4, 7, 0.46) 100%)',
        }}
      />

      {/* Subtle Accessibility Playback Control */}
      <button
        type="button"
        onClick={() => setIsPaused((p) => !p)}
        aria-label={isPaused ? 'Resume background animation' : 'Pause background animation'}
        title={isPaused ? 'Resume background animation' : 'Pause background animation'}
        className="fixed bottom-4 left-4 z-40 flex h-9 items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#08080c]/70 px-3 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F6E2A2]/90 backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:bg-[#08080c]/90"
      >
        {isPaused ? <Play className="h-3 w-3 text-[#D4AF37]" /> : <Pause className="h-3 w-3 text-[#D4AF37]" />}
        <span className="hidden sm:inline">{isPaused ? 'Play BG' : 'Motion'}</span>
      </button>
    </>
  );
});

BackgroundAnimation.displayName = 'BackgroundAnimation';
