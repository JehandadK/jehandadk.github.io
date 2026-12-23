import { useTheme } from '../context/ThemeContext';

const ThemeSwitch = () => {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      data-testid="theme-switch"
      aria-label="Switch between light and dark theme"
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        toggleTheme({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }}
      className="relative size-6 rounded-full text-gray-700 transition-transform duration-200 hover:scale-125 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
    >
      {/* Both icons render; CSS picks one, so the first paint is always right. */}
      <svg
        viewBox="0 0 24 24"
        className="absolute inset-0 rotate-90 scale-0 fill-current transition-transform duration-500 dark:rotate-0 dark:scale-100"
        aria-hidden="true"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute inset-0 stroke-current transition-transform duration-500 dark:-rotate-90 dark:scale-0"
        strokeWidth={2}
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4.5" className="fill-current" />
        <path d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
      </svg>
    </button>
  );
};

export { ThemeSwitch };
