import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { flushSync } from 'react-dom';

type Theme = 'light' | 'dark';

interface Point {
  x: number;
  y: number;
}

// TypeScript's DOM types do not cover view transitions yet.
type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

interface ThemeContextType {
  theme: Theme;
  /** Pass a viewport position to reveal the new theme outwards from it. */
  toggleTheme: (origin?: Point) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const applyThemeClass = (theme: Theme) =>
  document.documentElement.classList.toggle('dark', theme === 'dark');

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    // The inline script in _document has already applied the saved theme.
    setTheme(
      document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    );

    // Keep other open tabs in step.
    const onStorage = (event: StorageEvent) => {
      if (event.key !== 'theme') return;
      const next: Theme = event.newValue === 'light' ? 'light' : 'dark';
      applyThemeClass(next);
      setTheme(next);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleTheme = useCallback(
    (origin?: Point) => {
      const next: Theme = theme === 'light' ? 'dark' : 'light';
      const apply = () => {
        applyThemeClass(next);
        flushSync(() => setTheme(next));
      };

      try {
        localStorage.setItem('theme', next);
      } catch (error) {
        console.error('Failed to save theme preference:', error);
      }

      const root = document.documentElement;
      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      const doc = document as ViewTransitionDocument;
      if (!origin || reduceMotion || !doc.startViewTransition) {
        apply();
        return;
      }

      const { x, y } = origin;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      root.classList.add('theme-switching');
      const transition = doc.startViewTransition(apply);
      transition.ready
        .then(() =>
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 600,
              easing: 'ease-in-out',
              pseudoElement: '::view-transition-new(root)',
            },
          ),
        )
        // Rejects when the browser skips the animation; the theme still applies.
        .catch(() => {});
      transition.finished.finally(() =>
        root.classList.remove('theme-switching'),
      );
    },
    [theme],
  );

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
