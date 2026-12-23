import { m, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';

const MAX_TILT = 6;
const SPRING = { stiffness: 220, damping: 20 };

/** Card that leans towards the cursor, with a glow that follows it. */
const TiltCard = ({ children }: { children: ReactNode }) => {
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const glowX = useMotionValue(0);
  const glowY = useMotionValue(0);
  const glow = useMotionTemplate`radial-gradient(260px circle at ${glowX}px ${glowY}px, rgba(78, 205, 196, 0.2), transparent 70%)`;

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    glowX.set(x);
    glowY.set(y);
    rotateY.set((x / rect.width - 0.5) * 2 * MAX_TILT);
    rotateX.set((0.5 - y / rect.height) * 2 * MAX_TILT);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    // The outer box stays flat, so tilting never moves the hover target.
    <div onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <m.div
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="group relative rounded-xl border border-gray-200 bg-white/90 shadow-lg transition-shadow duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800/90"
      >
        <m.div
          aria-hidden="true"
          style={{ background: glow }}
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="relative">{children}</div>
      </m.div>
    </div>
  );
};

export { TiltCard };
