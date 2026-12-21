import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'black' | 'white';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'black',
  toggleTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Always start on titanium black by default so dark background is preferred every time
  const [theme, setTheme] = useState<Theme>('black');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'white') {
      root.dataset.theme = 'white';
      root.classList.remove('dark');
    } else {
      delete root.dataset.theme;
      root.classList.add('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'black' ? 'white' : 'black'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
