import { Sparkles, Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-between">
      <a href="#top" className="flex items-center gap-2.5" aria-label="Stars FPS — главная">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-yellow-400 text-gray-950 shadow-glow">
          <Sparkles size={22} strokeWidth={2.5} />
        </span>
        <span className="text-lg font-extrabold tracking-tight text-white">Stars<span className="text-yellow-400">FPS</span></span>
      </a>
      <div className="hidden items-center gap-2 rounded-full border border-gray-700 bg-gray-800/70 px-3 py-2 text-xs font-medium text-gray-300 sm:flex">
        <Zap size={14} className="text-yellow-400" /> Заявка за минуту
      </div>
    </header>
  );
}
