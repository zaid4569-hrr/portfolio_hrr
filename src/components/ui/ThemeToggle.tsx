import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isWhite = theme === 'white';
  const label = isWhite ? 'Switch to titanium black theme' : 'Switch to white theme';

  return (
    <button
      type="button"
      data-testid="theme-toggle"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isWhite}
      title={label}
      className="inline-flex items-center justify-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
    >
      {isWhite ? (
        <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      )}
      <span className="hidden sm:inline text-[11px] font-mono uppercase tracking-wider">
        {isWhite ? 'Black' : 'White'}
      </span>
    </button>
  );
};
