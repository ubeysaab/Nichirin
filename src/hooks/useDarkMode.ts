import { useEffect, useState } from 'react';

export function useDarkMode() {
  // 1. Get initial value from the "Notebook" (localStorage)
  const [isDark, setIsDark] = useState(() => {
    // We use a function here so it only checks the notebook ONCE when the app starts
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;

    if (isDark) {
      root.classList.add('dark');
      // 2. Write "dark" in the notebook
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      // 3. Write "light" in the notebook
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return { isDark, setIsDark };
}