import { MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 text-sm sm:flex-row">
      <a href="https://t.me/ugiwi" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gray-400 transition hover:text-white">
        <MessageCircle size={16} className="text-yellow-400" /> Поддержка
      </a>
      <p className="text-xs text-gray-500">© {new Date().getFullYear()} Stars FPS</p>
      <span className="rounded-full border border-gray-700 bg-gray-800 px-3 py-1 text-xs font-semibold text-gray-400">18+</span>
    </footer>
  );
}
