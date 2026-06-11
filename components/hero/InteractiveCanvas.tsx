'use client';

import { useEffect, useRef } from 'react';

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  base: number;
  angle: number;
  speed: number;
};

/**
 * A delicate vector mesh. Nodes drift on a sine flow-field; the cursor
 * carves a soft repulsion well around itself. Lines connect nearby nodes
 * to read as a living constellation.
 */
export function InteractiveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let nodes: Node[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;

    const seed = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = Math.min(180, Math.floor((w * h) / 14000));
      nodes = new Array(density).fill(0).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: 0,
        vy: 0,
        base: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        speed: 0.08 + Math.random() * 0.18,
      }));
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const observer = new ResizeObserver(seed);
    observer.observe(canvas);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(loop);
    });

    seed();

    let t = 0;
    const loop = () => {
      if (!running) return;
      t += reduced ? 0 : 0.0035;

      ctx.clearRect(0, 0, w, h);

      const gradient = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        320,
      );
      gradient.addColorStop(0, 'rgba(189,160,84,0.08)');
      gradient.addColorStop(1, 'rgba(189,160,84,0)');
      if (mouse.active) {
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      for (const n of nodes) {
        const flow =
          Math.sin((n.x + t * 60) * 0.0035 + n.base) +
          Math.cos((n.y + t * 40) * 0.0035 + n.base);
        n.angle += flow * 0.004;
        n.vx = Math.cos(n.angle) * n.speed;
        n.vy = Math.sin(n.angle) * n.speed;

        if (mouse.active) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            const force = (1 - dist / 180) * 1.6;
            n.vx += (dx / (dist || 1)) * force;
            n.vy += (dy / (dist || 1)) * force;
          }
        }

        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;
      }

      ctx.lineCap = 'round';
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = dx * dx + dy * dy;
          if (dist < 18000) {
            const alpha = 1 - dist / 18000;
            ctx.strokeStyle = `rgba(189,160,84,${alpha * 0.22})`;
            ctx.lineWidth = alpha * 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const pulse = 0.6 + Math.sin(t * 4 + n.base) * 0.4;
        ctx.fillStyle = `rgba(241,226,166,${0.35 * pulse})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full gpu"
    />
  );
}
