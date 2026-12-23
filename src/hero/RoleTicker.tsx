import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

const INTERVAL_MS = 2600;

/** Cycles through roles. Reduced-motion visitors see them all at once. */
const RoleTicker = ({ roles }: { roles: string[] }) => {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (reduceMotion || paused) return undefined;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % roles.length),
      INTERVAL_MS,
    );
    return () => clearInterval(timer);
  }, [reduceMotion, paused, roles.length]);

  const allRoles = roles.join(' · ');
  if (mounted && reduceMotion) return <p>{allRoles}</p>;

  return (
    <div
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <p className="sr-only">{allRoles}</p>
      <div aria-hidden="true" className="relative h-[1.6em] overflow-hidden">
        <AnimatePresence initial={false}>
          <m.span
            key={roles[index]}
            className="absolute inset-x-0"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {roles[index]}
          </m.span>
        </AnimatePresence>
      </div>
    </div>
  );
};

export { RoleTicker };
