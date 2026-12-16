import { useEffect, useRef } from 'react';
import { afterLoad } from '../perf';

// Polvo dorado: partículas que flotan, titilan y reaccionan suave al mouse.
// Se pausa cuando la sección no está en pantalla para no gastar batería.
export default function GoldDust({ density = 70, color = '242, 198, 187', maxSize = 2.2, speed = 1, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let w = 0;
    let h = 0;
    let raf = 0;
    let alive = true;
    let visible = true;
    let parts = [];
    let lastT = 0;
    const small = window.innerWidth < 720;
    const frameGap = small ? 1000 / 30 : 0;

    // Un solo brillo dibujado una vez; luego cada partícula es un drawImage (muy barato).
    const sprite = document.createElement('canvas');
    const S = 32;
    sprite.width = sprite.height = S;
    const sctx = sprite.getContext('2d');
    const sg = sctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    sg.addColorStop(0, `rgba(${color}, 0.95)`);
    sg.addColorStop(0.35, `rgba(${color}, 0.45)`);
    sg.addColorStop(1, `rgba(${color}, 0)`);
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, S, S);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const make = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.4 + Math.random() * maxSize,
      vy: -(0.08 + Math.random() * 0.35) * speed,
      vx: (Math.random() - 0.5) * 0.15 * speed,
      tw: Math.random() * Math.PI * 2,
      ts: 0.01 + Math.random() * 0.03,
      depth: 0.3 + Math.random() * 0.9,
      star: Math.random() < 0.08
    });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(((small ? density * 0.6 : density) * w * h) / (1280 * 800));
      parts = Array.from({ length: Math.max(14, Math.min(count, 180)) }, make);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      for (const p of parts) {
        p.y += p.vy;
        p.x += p.vx;
        p.tw += p.ts;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const a = 0.25 + 0.75 * Math.abs(Math.sin(p.tw));
        const x = p.x + mouse.x * p.depth * 18;
        const y = p.y + mouse.y * p.depth * 18;
        if (p.star) {
          const st = p.r * 3.2 * a;
          ctx.globalAlpha = 0.8 * a;
          ctx.strokeStyle = `rgb(${color})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(x - st, y);
          ctx.lineTo(x + st, y);
          ctx.moveTo(x, y - st);
          ctx.lineTo(x, y + st);
          ctx.stroke();
        }
        const d = p.r * 6;
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, x - d / 2, y - d / 2, d, d);
      }
    };

    const loop = t => {
      if (visible && t - lastT >= frameGap) {
        lastT = t;
        draw();
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = e => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });
    afterLoad(400).then(() => {
      if (!alive) return;
      canvas.classList.add('is-on');
      if (reduce) draw();
      else raf = requestAnimationFrame(loop);
    });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [density, color, maxSize, speed]);

  return <canvas ref={ref} className={`gold-dust ${className}`} aria-hidden="true" />;
}
