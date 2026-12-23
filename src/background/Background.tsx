import { useEffect, useRef } from 'react';

import { useTheme } from '../context/ThemeContext';
import { createConstellation } from './constellation';

/** Full-page particle field. Sits behind the content and never takes clicks. */
const Background = () => {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const constellation = useRef<ReturnType<typeof createConstellation>>(null);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    constellation.current = createConstellation(canvasRef.current, theme);
    return () => constellation.current?.destroy();
  }, []);

  useEffect(() => {
    constellation.current?.setTheme(theme);
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 size-full"
    />
  );
};

export { Background };
