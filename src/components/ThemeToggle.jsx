
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
  }, [isLight]);

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setIsLight((current) => !current)}
      aria-label={isLight ? 'Aktifkan dark mode' : 'Aktifkan light mode'}
      title={isLight ? 'Dark Mode' : 'Light Mode'}
    >
      {isLight ? <Moon size={21} /> : <Sun size={21} />}
    </button>
  );
}
