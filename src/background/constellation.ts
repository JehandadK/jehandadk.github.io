/* eslint-disable no-param-reassign -- dots are mutated in place every frame */
/**
 * Canvas particle field. Dots gather into a `</>` glyph, scatter, then drift.
 * They link to neighbours and to the pointer, and a click pushes them away.
 */

type Vec = readonly [number, number];

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Drift velocity the dot settles back to. */
  driftX: number;
  driftY: number;
  size: number;
  alpha: number;
  color: number;
  targetX: number;
  targetY: number;
}

const FORM_MS = 1500;
const LINK_DISTANCE = 120;
const POINTER_DISTANCE = 190;
const BLAST_DISTANCE = 220;

// Echoes the hero name gradient.
const ACCENT = '78, 205, 196';
const PALETTES = {
  dark: { dots: ['100, 116, 139', '148, 163, 184', ACCENT], link: 0.28 },
  light: { dots: ['71, 85, 105', '100, 116, 139', '69, 183, 209'], link: 0.24 },
};

// Strokes of `</>` in a unit box about 2.4 wide and 1 high.
const GLYPH: Vec[][] = [
  [
    [-0.55, -0.4],
    [-1.2, 0],
    [-0.55, 0.4],
  ],
  [
    [0.2, -0.5],
    [-0.2, 0.5],
  ],
  [
    [0.55, -0.4],
    [1.2, 0],
    [0.55, 0.4],
  ],
];

const glyphPoints = (count: number): Vec[] => {
  const segments = GLYPH.flatMap((stroke) =>
    stroke.slice(1).map((to, i) => {
      const from = stroke[i]!;
      return {
        from,
        to,
        length: Math.hypot(to[0] - from[0], to[1] - from[1]),
      };
    }),
  );
  const total = segments.reduce((sum, segment) => sum + segment.length, 0);

  return Array.from({ length: count }, (_, i) => {
    let distance = (i / count) * total;
    const segment =
      segments.find(({ length }) => {
        if (distance <= length) return true;
        distance -= length;
        return false;
      }) ?? segments[segments.length - 1]!;
    const t = Math.min(distance / segment.length, 1);
    return [
      segment.from[0] + (segment.to[0] - segment.from[0]) * t,
      segment.from[1] + (segment.to[1] - segment.from[1]) * t,
    ] as const;
  });
};

export type ConstellationTheme = keyof typeof PALETTES;

export const createConstellation = (
  canvas: HTMLCanvasElement,
  initialTheme: ConstellationTheme,
) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let palette = PALETTES[initialTheme];
  let width = window.innerWidth;
  let height = window.innerHeight;
  let pointer: { x: number; y: number } | null = null;
  let frame = 0;
  let last = 0;
  let elapsed = 0;
  let scattered = false;

  const count = Math.round(
    Math.min(110, Math.max(45, (width * height) / 11000)),
  );
  const scale = Math.min(width * 0.36, height * 0.42, 420);
  const dots: Dot[] = glyphPoints(count).map(([gx, gy], i) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 8 + Math.random() * 16;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      driftX: Math.cos(angle) * speed,
      driftY: Math.sin(angle) * speed,
      size: 1 + Math.random() * 1.6,
      alpha: 0.35 + Math.random() * 0.45,
      color: i % 7 === 0 ? 2 : i % 2,
      targetX: width / 2 + gx * scale,
      targetY: height * 0.47 + gy * scale,
    };
  });

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < dots.length; i += 1) {
      const a = dots[i]!;
      for (let j = i + 1; j < dots.length; j += 1) {
        const b = dots[j]!;
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < LINK_DISTANCE) {
          const alpha = (1 - distance / LINK_DISTANCE) * palette.link;
          ctx.strokeStyle = `rgba(${palette.dots[1]}, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      let glow = 0;
      if (pointer) {
        const distance = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        glow = Math.max(0, 1 - distance / POINTER_DISTANCE);
        if (glow > 0) {
          ctx.strokeStyle = `rgba(${palette.dots[2]}, ${glow * 0.6})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgba(${palette.dots[a.color]}, ${Math.min(1, a.alpha + glow * 0.5)})`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.size * (1 + glow), 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const step = (dt: number) => {
    elapsed += dt * 1000;
    const forming = elapsed < FORM_MS;

    if (!forming && !scattered) {
      scattered = true;
      dots.forEach((dot) => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 200 + Math.random() * 700;
        dot.vx = Math.cos(angle) * speed;
        dot.vy = Math.sin(angle) * speed;
      });
    }

    dots.forEach((dot) => {
      if (forming) {
        const pull = 1 - Math.exp(-5.5 * dt);
        dot.x += (dot.targetX - dot.x) * pull;
        dot.y += (dot.targetY - dot.y) * pull;
        return;
      }
      const settle = 1 - Math.exp(-1.8 * dt);
      dot.vx += (dot.driftX - dot.vx) * settle;
      dot.vy += (dot.driftY - dot.vy) * settle;
      dot.x += dot.vx * dt;
      dot.y += dot.vy * dt;

      if (dot.x < 0 || dot.x > width) {
        dot.x = Math.min(width, Math.max(0, dot.x));
        dot.vx *= -1;
        dot.driftX *= -1;
      }
      if (dot.y < 0 || dot.y > height) {
        dot.y = Math.min(height, Math.max(0, dot.y));
        dot.vy *= -1;
        dot.driftY *= -1;
      }
    });
  };

  const loop = (now: number) => {
    // Clamp so a throttled tab does not make dots jump.
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    step(dt);
    draw();
    frame = requestAnimationFrame(loop);
  };

  const start = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (motionQuery.matches) {
      pointer = null;
      draw();
    } else if (!document.hidden) {
      frame = requestAnimationFrame(loop);
    }
  };

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const scaleX = window.innerWidth / width;
    const scaleY = window.innerHeight / height;
    width = window.innerWidth;
    height = window.innerHeight;
    dots.forEach((dot) => {
      dot.x *= scaleX;
      dot.y *= scaleY;
      dot.targetX *= scaleX;
      dot.targetY *= scaleY;
    });
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineWidth = 0.8;
    draw();
  };

  const onPointerMove = (event: PointerEvent) => {
    if (!motionQuery.matches) pointer = { x: event.clientX, y: event.clientY };
  };
  const clearPointer = () => {
    pointer = null;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') clearPointer();
  };
  const onClick = (event: MouseEvent) => {
    // Keyboard-triggered clicks report no position.
    if (motionQuery.matches || event.detail === 0) return;
    dots.forEach((dot) => {
      const dx = dot.x - event.clientX;
      const dy = dot.y - event.clientY;
      const distance = Math.hypot(dx, dy) || 1;
      const force = Math.max(0, 1 - distance / BLAST_DISTANCE) * 700;
      dot.vx += (dx / distance) * force;
      dot.vy += (dy / distance) * force;
    });
  };

  resize();
  start();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', clearPointer);
  window.addEventListener('click', onClick);
  document.documentElement.addEventListener('pointerleave', clearPointer);
  document.addEventListener('visibilitychange', start);
  motionQuery.addEventListener('change', start);

  return {
    setTheme(theme: ConstellationTheme) {
      palette = PALETTES[theme];
      draw();
    },
    destroy() {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', clearPointer);
      window.removeEventListener('click', onClick);
      document.documentElement.removeEventListener(
        'pointerleave',
        clearPointer,
      );
      document.removeEventListener('visibilitychange', start);
      motionQuery.removeEventListener('change', start);
    },
  };
};
