import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

type GameStatus = 'ready' | 'playing' | 'paused' | 'won' | 'gameover';

interface Brick {
  x: number;
  y: number;
  size: number;
  alive: boolean;
}

const LOGICAL_WIDTH = 960;
const DEFAULT_LOGICAL_HEIGHT = 540;
const BALL_RADIUS = 8;
const BALL_SPEED = 450;
const PADDLE_WIDTH = 132;
const PADDLE_HEIGHT = 12;
const PADDLE_SPEED = 640;
const INITIAL_LIVES = 3;

const GLYPHS: Record<string, readonly string[]> = {
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110']
};

function createHelloWorldBricks(logicalWidth: number): Brick[] {
  const words = ['HELLO', 'WORLD'] as const;
  const glyphCols = 5;
  const glyphRows = 7;
  const letterGapCols = 1;
  const wordGapRows = 2;
  const totalCols = 5 * glyphCols + 4 * letterGapCols; // 29
  const brickSize = 15.5;
  const step = 19;
  const gridWidth = totalCols * step - (step - brickSize);
  const startX = (logicalWidth - gridWidth) / 2;
  const startY = 30;

  const bricks: Brick[] = [];

  words.forEach((word, wordIdx) => {
    const rowOffset = wordIdx * (glyphRows + wordGapRows);
    Array.from(word).forEach((char, charIdx) => {
      const glyph = GLYPHS[char];
      if (!glyph) return;
      const colOffset = charIdx * (glyphCols + letterGapCols);

      glyph.forEach((rowPattern, r) => {
        for (let c = 0; c < rowPattern.length; c += 1) {
          if (rowPattern[c] === '1') {
            bricks.push({
              x: startX + (colOffset + c) * step,
              y: startY + (rowOffset + r) * step,
              size: brickSize,
              alive: true
            });
          }
        }
      });
    });
  });

  return bricks;
}

const INITIAL_BRICKS = createHelloWorldBricks(LOGICAL_WIDTH);
const TOTAL_BRICKS = INITIAL_BRICKS.length;

function getPaddleY(logicalHeight: number): number {
  return logicalHeight - 54;
}

export const HelloWorldGame: React.FC = () => {
  const { theme } = useTheme();
  const isWhiteTheme = theme === 'white';

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [status, setStatus] = useState<GameStatus>('ready');
  const [remaining, setRemaining] = useState<number>(TOTAL_BRICKS);
  const [lives, setLives] = useState<number>(INITIAL_LIVES);
  const [announcement, setAnnouncement] = useState<string>('Ready');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const logicalHeightRef = useRef<number>(DEFAULT_LOGICAL_HEIGHT);
  const statusRef = useRef<GameStatus>('ready');
  const livesRef = useRef<number>(INITIAL_LIVES);
  const remainingRef = useRef<number>(TOTAL_BRICKS);
  const bricksRef = useRef<Brick[]>(createHelloWorldBricks(LOGICAL_WIDTH));
  const paddleRef = useRef({ x: (LOGICAL_WIDTH - PADDLE_WIDTH) / 2, w: PADDLE_WIDTH, h: PADDLE_HEIGHT });
  const ballRef = useRef({
    x: LOGICAL_WIDTH / 2,
    y: getPaddleY(DEFAULT_LOGICAL_HEIGHT) - BALL_RADIUS,
    vx: BALL_SPEED * 0.22,
    vy: -BALL_SPEED * 0.975,
    radius: BALL_RADIUS
  });
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const themeRef = useRef<boolean>(isWhiteTheme);

  useEffect(() => {
    themeRef.current = isWhiteTheme;
  }, [isWhiteTheme]);

  const drawFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const cssW = cw / dpr;
    const cssH = ch / dpr;
    const logicalH = logicalHeightRef.current;
    const scaleX = cssW / LOGICAL_WIDTH;
    const scaleY = cssH / logicalH;

    const white = themeRef.current;
    const bgColor = white ? '#f7f6f2' : '#050505';
    const brickAliveColor = white ? '#111111' : '#e8e6e0';
    const brickGhostColor = white ? 'rgba(17, 17, 17, 0.08)' : 'rgba(255, 255, 255, 0.08)';
    const ballColor = white ? '#111111' : '#ffffff';
    const paddleColor = white ? '#111111' : '#e8e6e0';
    const guideColor = white ? 'rgba(17, 17, 17, 0.1)' : 'rgba(255, 255, 255, 0.1)';

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, cssW, cssH);

    ctx.scale(scaleX, scaleY);

    // Subtle baseline below paddle
    const paddleY = getPaddleY(logicalH);
    ctx.fillStyle = guideColor;
    ctx.fillRect(24, paddleY + PADDLE_HEIGHT + 12, LOGICAL_WIDTH - 48, 1);

    // Draw HELLO WORLD bricks (intact + ghost broken)
    const bricks = bricksRef.current;
    for (let i = 0; i < bricks.length; i += 1) {
      const brick = bricks[i];
      ctx.fillStyle = brick.alive ? brickAliveColor : brickGhostColor;
      ctx.fillRect(brick.x, brick.y, brick.size, brick.size);
    }

    // Draw paddle
    const paddle = paddleRef.current;
    ctx.fillStyle = paddleColor;
    ctx.beginPath();
    ctx.roundRect(paddle.x, paddleY, paddle.w, paddle.h, 6);
    ctx.fill();

    // Draw circular ball
    const ball = ballRef.current;
    ctx.fillStyle = ballColor;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle overlay prompt when won or gameover
    const currentStatus = statusRef.current;
    if (currentStatus === 'won' || currentStatus === 'gameover') {
      ctx.fillStyle = white ? 'rgba(247, 246, 242, 0.72)' : 'rgba(5, 5, 5, 0.72)';
      ctx.fillRect(0, logicalH * 0.56, LOGICAL_WIDTH, logicalH * 0.24);
      ctx.fillStyle = white ? '#111111' : '#ffffff';
      ctx.font = '700 28px "Plus Jakarta Sans", Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        currentStatus === 'won' ? 'ALL SHIPPED' : 'OUT OF LIVES',
        LOGICAL_WIDTH / 2,
        logicalH * 0.68
      );
    }

    ctx.restore();
  }, []);

  const resetBallOnPaddle = useCallback((nextStatus: GameStatus) => {
    const paddle = paddleRef.current;
    const paddleY = getPaddleY(logicalHeightRef.current);
    ballRef.current = {
      x: paddle.x + paddle.w / 2,
      y: paddleY - BALL_RADIUS,
      vx: BALL_SPEED * 0.2,
      vy: -BALL_SPEED * 0.9798,
      radius: BALL_RADIUS
    };
    statusRef.current = nextStatus;
    setStatus(nextStatus);
  }, []);

  const handleReset = useCallback(() => {
    bricksRef.current = createHelloWorldBricks(LOGICAL_WIDTH);
    remainingRef.current = bricksRef.current.length;
    livesRef.current = INITIAL_LIVES;
    paddleRef.current.x = (LOGICAL_WIDTH - PADDLE_WIDTH) / 2;
    setRemaining(bricksRef.current.length);
    setLives(INITIAL_LIVES);
    setAnnouncement('Reset');
    resetBallOnPaddle('ready');
    drawFrame();
  }, [drawFrame, resetBallOnPaddle]);

  const launchOrTogglePlay = useCallback(() => {
    const current = statusRef.current;
    if (current === 'won' || current === 'gameover') {
      bricksRef.current = createHelloWorldBricks(LOGICAL_WIDTH);
      remainingRef.current = bricksRef.current.length;
      livesRef.current = INITIAL_LIVES;
      paddleRef.current.x = (LOGICAL_WIDTH - PADDLE_WIDTH) / 2;
      setRemaining(bricksRef.current.length);
      setLives(INITIAL_LIVES);
      resetBallOnPaddle('playing');
      ballRef.current.vx = BALL_SPEED * 0.22;
      ballRef.current.vy = -BALL_SPEED * 0.975;
      setAnnouncement('Playing');
      drawFrame();
      return;
    }

    if (current === 'ready') {
      ballRef.current.vx = BALL_SPEED * 0.22;
      ballRef.current.vy = -BALL_SPEED * 0.975;
      statusRef.current = 'playing';
      setStatus('playing');
      setAnnouncement('Playing');
    } else if (current === 'playing') {
      statusRef.current = 'paused';
      setStatus('paused');
      setAnnouncement('Paused');
    } else if (current === 'paused') {
      statusRef.current = 'playing';
      setStatus('playing');
      setAnnouncement('Playing');
    }
    drawFrame();
  }, [drawFrame, resetBallOnPaddle]);

  // ResizeObserver for crisp 1:1 circular ball & square bricks at 360px, 768px, 1440px
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const updateSize = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextLogicalH = Math.max(420, Math.round(LOGICAL_WIDTH * (rect.height / rect.width)));
      logicalHeightRef.current = nextLogicalH;

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      paddleRef.current.x = Math.max(
        0,
        Math.min(LOGICAL_WIDTH - paddleRef.current.w, paddleRef.current.x)
      );

      const newPaddleY = getPaddleY(nextLogicalH);
      if (statusRef.current === 'ready') {
        ballRef.current.y = newPaddleY - BALL_RADIUS;
        ballRef.current.x = paddleRef.current.x + paddleRef.current.w / 2;
      } else {
        ballRef.current.y = Math.min(ballRef.current.y, newPaddleY - BALL_RADIUS - 2);
      }

      drawFrame();
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [drawFrame]);

  // Redraw immediately when theme flips
  useEffect(() => {
    drawFrame();
  }, [isWhiteTheme, drawFrame]);

  // Animation / physics loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const stepPhysics = (dt: number) => {
      const logicalH = logicalHeightRef.current;
      const paddle = paddleRef.current;
      const paddleY = getPaddleY(logicalH);

      // Keyboard / hold-button paddle motion
      let moveDir = 0;
      if (keysRef.current.left) moveDir -= 1;
      if (keysRef.current.right) moveDir += 1;

      if (moveDir !== 0) {
        paddle.x = Math.max(
          0,
          Math.min(LOGICAL_WIDTH - paddle.w, paddle.x + moveDir * PADDLE_SPEED * dt)
        );
        if (statusRef.current === 'ready') {
          ballRef.current.x = paddle.x + paddle.w / 2;
        }
      }

      if (statusRef.current !== 'playing') return;

      const substeps = dt > 0.016 ? 2 : 1;
      const subDt = dt / substeps;

      for (let s = 0; s < substeps; s += 1) {
        if (statusRef.current !== 'playing') break;

        const ball = ballRef.current;
        ball.x += ball.vx * subDt;
        ball.y += ball.vy * subDt;

        // Wall collisions
        if (ball.x - ball.radius <= 0) {
          ball.x = ball.radius;
          ball.vx = Math.abs(ball.vx);
        } else if (ball.x + ball.radius >= LOGICAL_WIDTH) {
          ball.x = LOGICAL_WIDTH - ball.radius;
          ball.vx = -Math.abs(ball.vx);
        }

        if (ball.y - ball.radius <= 0) {
          ball.y = ball.radius;
          ball.vy = Math.abs(ball.vy);
        }

        // Paddle collision (bounce only when vy > 0, clamp ball.y)
        if (
          ball.vy > 0 &&
          ball.y + ball.radius >= paddleY &&
          ball.y - ball.radius <= paddleY + paddle.h &&
          ball.x + ball.radius >= paddle.x &&
          ball.x - ball.radius <= paddle.x + paddle.w
        ) {
          ball.y = paddleY - ball.radius;
          const hitNorm = Math.max(
            -0.9,
            Math.min(0.9, (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2))
          );
          const angle = hitNorm * (Math.PI / 3); // up to 60 deg
          ball.vx = BALL_SPEED * Math.sin(angle);
          ball.vy = -BALL_SPEED * Math.cos(angle);
        }

        // Brick collision (max 1 brick per substep)
        const bricks = bricksRef.current;
        for (let i = 0; i < bricks.length; i += 1) {
          const brick = bricks[i];
          if (!brick.alive) continue;

          const closestX = Math.max(brick.x, Math.min(ball.x, brick.x + brick.size));
          const closestY = Math.max(brick.y, Math.min(ball.y, brick.y + brick.size));
          const dx = ball.x - closestX;
          const dy = ball.y - closestY;

          if (dx * dx + dy * dy <= ball.radius * ball.radius) {
            brick.alive = false;

            // Reflect along minimum penetration axis
            const overlapLeft = ball.x + ball.radius - brick.x;
            const overlapRight = brick.x + brick.size - (ball.x - ball.radius);
            const overlapTop = ball.y + ball.radius - brick.y;
            const overlapBottom = brick.y + brick.size - (ball.y - ball.radius);
            const minOverlapX = Math.min(overlapLeft, overlapRight);
            const minOverlapY = Math.min(overlapTop, overlapBottom);

            if (minOverlapX < minOverlapY) {
              ball.vx = -ball.vx;
            } else {
              ball.vy = -ball.vy;
            }

            // Enforce minimum |vy| >= 0.25 * speed
            if (Math.abs(ball.vy) < BALL_SPEED * 0.25) {
              const signY = ball.vy === 0 ? 1 : Math.sign(ball.vy);
              const signX = ball.vx === 0 ? 1 : Math.sign(ball.vx);
              ball.vy = signY * BALL_SPEED * 0.25;
              ball.vx = signX * Math.sqrt(Math.max(0, BALL_SPEED * BALL_SPEED - ball.vy * ball.vy));
            }

            remainingRef.current -= 1;
            setRemaining(remainingRef.current);

            if (remainingRef.current <= 0) {
              statusRef.current = 'won';
              setStatus('won');
              setAnnouncement('All bricks cleared');
            } else {
              setAnnouncement('Brick broken');
            }
            break;
          }
        }

        // Enforce minimum vertical speed invariant after wall/brick bounces
        if (Math.abs(ball.vy) < BALL_SPEED * 0.25) {
          const signY = ball.vy === 0 ? -1 : Math.sign(ball.vy);
          const signX = ball.vx === 0 ? 1 : Math.sign(ball.vx);
          ball.vy = signY * BALL_SPEED * 0.25;
          ball.vx = signX * Math.sqrt(Math.max(0, BALL_SPEED * BALL_SPEED - ball.vy * ball.vy));
        }

        // Bottom miss check
        if (ball.y - ball.radius > logicalH) {
          const nextLives = livesRef.current - 1;
          livesRef.current = nextLives;
          setLives(nextLives);
          if (nextLives <= 0) {
            statusRef.current = 'gameover';
            setStatus('gameover');
            setAnnouncement('Game over');
          } else {
            resetBallOnPaddle('ready');
            setAnnouncement('Ready');
          }
          break;
        }
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.033, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      stepPhysics(dt);
      drawFrame();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [drawFrame, resetBallOnPaddle]);

  // Keyboard controls (active on stage focus OR while playing)
  useEffect(() => {
    const isInteractiveInput = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const stageFocused = document.activeElement === stageRef.current;
      const isPlaying = statusRef.current === 'playing';
      if (!stageFocused && !isPlaying) return;
      if (isInteractiveInput(e.target)) return;

      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        if (e.key === 'ArrowLeft') e.preventDefault();
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        if (e.key === 'ArrowRight') e.preventDefault();
        keysRef.current.right = true;
      } else if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        launchOrTogglePlay();
      } else if (e.key === 'r' || e.key === 'R') {
        handleReset();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [handleReset, launchOrTogglePlay]);

  const movePaddleToClientX = useCallback((clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;

    const logicalX = ((clientX - rect.left) / rect.width) * LOGICAL_WIDTH;
    const paddle = paddleRef.current;
    paddle.x = Math.max(0, Math.min(LOGICAL_WIDTH - paddle.w, logicalX - paddle.w / 2));

    if (statusRef.current === 'ready') {
      ballRef.current.x = paddle.x + paddle.w / 2;
    }
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    movePaddleToClientX(e.clientX);
    if (statusRef.current === 'ready') {
      launchOrTogglePlay();
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if ((statusRef.current === 'playing' && e.pointerType === 'mouse') || isDragging) {
      movePaddleToClientX(e.clientX);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const playLabel =
    status === 'playing'
      ? 'Pause'
      : status === 'paused'
        ? 'Resume'
        : status === 'won' || status === 'gameover'
          ? 'Play Again'
          : 'Play';

  return (
    <section
      id="play"
      className="bg-[var(--bg-primary)] text-[var(--text-primary)] py-20 md:py-28 px-4 sm:px-6 md:px-16 scroll-mt-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="inline-block pb-1 border-b-2 border-[var(--accent)] text-xs sm:text-sm font-medium tracking-wide text-[var(--text-secondary)]">
            Break it if you can. It still ships.
          </p>
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[var(--text-muted)] tabular-nums">
            BRICKS: {remaining}/{TOTAL_BRICKS} · LIVES: {lives}
          </p>
        </div>

        <div
          ref={stageRef}
          role="application"
          aria-roledescription="brick breaker"
          aria-label="Hello World — a playable brick breaker headline. Arrow keys or pointer move the paddle, space launches the ball."
          tabIndex={0}
          data-testid="hello-world-game"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: status === 'playing' || isDragging ? 'none' : 'pan-y' }}
          className="relative w-full aspect-[16/10] sm:aspect-[16/9] select-none outline-none rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-primary)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] cursor-pointer overflow-hidden"
        >
          <canvas ref={canvasRef} className="block w-full h-full" />

          <h2 className="sr-only">Hello World</h2>
          <p aria-live="polite" className="sr-only">
            {announcement}
          </p>

          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-2 sm:gap-3 pointer-events-none">
            <button
              type="button"
              data-testid="game-play-btn"
              onClick={(e) => {
                e.stopPropagation();
                launchOrTogglePlay();
              }}
              className="pointer-events-auto cursor-pointer inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2 bg-[var(--bg-primary)] border border-[var(--accent)]/60 text-[var(--accent)] text-[11px] sm:text-xs font-mono tracking-[0.24em] uppercase transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {status === 'playing' ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{playLabel}</span>
            </button>

            <button
              type="button"
              data-testid="game-reset-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleReset();
              }}
              aria-label="Reset game"
              className="pointer-events-auto cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 bg-[var(--bg-primary)] border border-[var(--border-hairline)] text-[var(--text-muted)] text-[11px] sm:text-xs font-mono tracking-[0.2em] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Mobile press-and-hold paddle nudge buttons */}
        <div className="mt-3 flex items-center justify-between gap-3 md:hidden">
          <button
            type="button"
            aria-label="Move paddle left"
            onPointerDown={() => {
              keysRef.current.left = true;
            }}
            onPointerUp={() => {
              keysRef.current.left = false;
            }}
            onPointerLeave={() => {
              keysRef.current.left = false;
            }}
            onPointerCancel={() => {
              keysRef.current.left = false;
            }}
            className="flex-1 py-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-widest active:bg-[var(--accent)] active:text-[var(--accent-contrast)] select-none touch-none"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>Left</span>
          </button>
          <button
            type="button"
            aria-label="Move paddle right"
            onPointerDown={() => {
              keysRef.current.right = true;
            }}
            onPointerUp={() => {
              keysRef.current.right = false;
            }}
            onPointerLeave={() => {
              keysRef.current.right = false;
            }}
            onPointerCancel={() => {
              keysRef.current.right = false;
            }}
            className="flex-1 py-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 text-xs font-mono uppercase tracking-widest active:bg-[var(--accent)] active:text-[var(--accent-contrast)] select-none touch-none"
          >
            <span>Right</span>
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 hidden sm:block text-[11px] font-mono tracking-[0.18em] uppercase text-[var(--text-subtle)]">
          Move: Mouse / Touch / ← → · Launch / Pause: Space · Reset: R
        </p>
      </div>
    </section>
  );
};
