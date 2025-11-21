import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-10 border-b border-[#111111] bg-[#000000] text-white animate-fade-in">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="MoodRecipe logo"
            className="h-14 w-14 md:h-16 md:w-16 object-contain shadow-md"
          />
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/about"
            className="px-4 py-2 rounded-lg border border-transparent hover:border-[#111111] dark:hover:border-[#3a3a3a] transition-colors"
          >
            About
          </Link>
        </div>
      </div>
    </header>
  );
}
