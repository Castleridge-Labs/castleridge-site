'use client';

import { useEffect, useRef } from 'react';

/**
 * LoopField — the signature Castleridge visualization.
 *
 * Noisy, scattered signals enter from the edges, are gradually captured by a
 * set of concentric loops, and then settle into stable repeating orbits that
 * leave a faint trace behind them. It is the company thesis rendered directly:
 * repeated work becoming a reliable system.
 *
 * Fully decorative — hidden from assistive technology. Honours
 * prefers-reduced-motion by drawing a single settled frame with no animation.
 */

type Signal = {
  /** progress from free-floating (0) to fully captured by its loop (1) */
  capture: number;
  captureRate: number;
  /** current free-floating position, in unit space (-1..1) */
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** loop assignment */
  ring: number;
  angle: number;
  speed: number;
  size: number;
  warm: number;
};

const RINGS = 4;

function makeSignal(settled: boolean): Signal {
  const edge = Math.random();
  const ring = Math.floor(Math.random() * RINGS);
  return {
    capture: settled ? 1 : 0,
    captureRate: 0.0016 + Math.random() * 0.0034,
    x: (edge < 0.5 ? -1.25 : 1.25) * (0.7 + Math.random() * 0.6),
    y: (Math.random() * 2 - 1) * 1.15,
    vx: (Math.random() * 2 - 1) * 0.0016,
    vy: (Math.random() * 2 - 1) * 0.0016,
    ring,
    angle: Math.random() * Math.PI * 2,
    speed: (0.0016 + ring * 0.0007) * (Math.random() < 0.5 ? -1 : 1),
    size: 0.7 + Math.random() * 1.7,
    warm: Math.random(),
  };
}

export default function LoopField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;
    let inViewport = true;

    const pointer = { x: 0, y: 0, target: 0, strength: 0 };
    const signals: Signal[] = Array.from({ length: 170 }, () =>
      makeSignal(reduceMotion || Math.random() < 0.35),
    );

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.target = 1;
    };

    const onPointerLeave = () => {
      pointer.target = 0;
    };

    /** unit space -> device pixels */
    const project = (x: number, y: number) => {
      const scale = Math.min(width, height) * 0.46;
      return [width * 0.5 + x * scale, height * 0.5 + y * scale] as const;
    };

    const ringRadius = (ring: number) => 0.34 + ring * 0.19;

    const drawRings = (time: number) => {
      for (let ring = 0; ring < RINGS; ring += 1) {
        const radius = ringRadius(ring);
        ctx.beginPath();
        for (let step = 0; step <= 128; step += 1) {
          const angle = (step / 128) * Math.PI * 2;
          // gentle ridge-line deformation so the loops read as terrain, not clockwork
          const ridge =
            1 +
            Math.sin(angle * 3 + ring * 1.7 + time * 0.00016) * 0.045 +
            Math.sin(angle * 5 - ring * 0.9 - time * 0.00011) * 0.022;
          const [px, py] = project(
            Math.cos(angle) * radius * ridge,
            Math.sin(angle) * radius * ridge * 0.74,
          );
          if (step === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = `rgba(214, 118, 46, ${0.1 + (RINGS - ring) * 0.035})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const frame = (time: number) => {
      if (!running || !inViewport || document.hidden) return;

      // trace decay — settled signals leave a fading path behind them
      ctx.fillStyle = 'rgba(14, 14, 15, 0.13)';
      ctx.fillRect(0, 0, width, height);

      drawRings(time);
      pointer.strength += (pointer.target - pointer.strength) * 0.05;

      for (const signal of signals) {
        if (signal.capture < 1) {
          signal.capture = Math.min(1, signal.capture + signal.captureRate);
          signal.x += signal.vx;
          signal.y += signal.vy;
        }

        signal.angle += signal.speed * (0.35 + signal.capture);

        const radius = ringRadius(signal.ring);
        const orbitX = Math.cos(signal.angle) * radius;
        const orbitY = Math.sin(signal.angle) * radius * 0.74;

        // ease from chaotic drift into the settled loop
        const t = signal.capture * signal.capture * (3 - 2 * signal.capture);
        let x = signal.x + (orbitX - signal.x) * t;
        let y = signal.y + (orbitY - signal.y) * t;

        if (pointer.strength > 0.001) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 0.42 && dist > 0.0001) {
            const push = ((0.42 - dist) / 0.42) * 0.075 * pointer.strength;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }

        const [px, py] = project(x, y);
        const alpha = 0.16 + t * 0.72;
        const copper = signal.warm > 0.42;
        ctx.beginPath();
        ctx.arc(px, py, signal.size * (0.6 + t * 0.6), 0, Math.PI * 2);
        ctx.fillStyle = copper
          ? `rgba(232, 132, 54, ${alpha})`
          : `rgba(238, 232, 220, ${alpha * 0.8})`;
        ctx.fill();
      }

      // retire a settled signal occasionally so the field keeps breathing
      if (Math.random() < 0.012) {
        const index = Math.floor(Math.random() * signals.length);
        signals[index] = makeSignal(false);
      }

      raf = window.requestAnimationFrame(frame);
    };

    const drawStaticFrame = () => {
      ctx.fillStyle = 'rgba(14, 14, 15, 1)';
      ctx.fillRect(0, 0, width, height);
      drawRings(0);
      for (const signal of signals) {
        const radius = ringRadius(signal.ring);
        const [px, py] = project(
          Math.cos(signal.angle) * radius,
          Math.sin(signal.angle) * radius * 0.74,
        );
        ctx.beginPath();
        ctx.arc(px, py, signal.size, 0, Math.PI * 2);
        ctx.fillStyle =
          signal.warm > 0.42
            ? 'rgba(232, 132, 54, 0.85)'
            : 'rgba(238, 232, 220, 0.7)';
        ctx.fill();
      }
    };

    resize();

    if (reduceMotion) {
      drawStaticFrame();
      const onResizeStatic = () => {
        resize();
        drawStaticFrame();
      };
      window.addEventListener('resize', onResizeStatic);
      return () => {
        running = false;
        window.removeEventListener('resize', onResizeStatic);
      };
    }

    ctx.fillStyle = 'rgba(14, 14, 15, 1)';
    ctx.fillRect(0, 0, width, height);
    raf = window.requestAnimationFrame(frame);

    const onResize = () => {
      resize();
      ctx.fillStyle = 'rgba(14, 14, 15, 1)';
      ctx.fillRect(0, 0, width, height);
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(raf);
      } else if (running && inViewport) {
        raf = window.requestAnimationFrame(frame);
      }
    };

    const visibilityObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            const nextInViewport = entry.isIntersecting;
            if (nextInViewport === inViewport) return;

            inViewport = nextInViewport;
            if (!inViewport) {
              window.cancelAnimationFrame(raf);
            } else if (running && !document.hidden) {
              raf = window.requestAnimationFrame(frame);
            }
          });

    visibilityObserver?.observe(canvas);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      running = false;
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      visibilityObserver?.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="loopfield" aria-hidden="true" />;
}
