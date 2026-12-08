import { Check, Star } from 'lucide-react';
import { packages } from '../data/packages.js';

const rubles = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
const counts = new Intl.NumberFormat('ru-RU');

export default function StarPackages({ selectedAmount, onSelect }) {
  return (
    <section aria-labelledby="packages-title">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h2 id="packages-title" className="text-xl font-bold text-white">Выберите пакет</h2>
          <p className="mt-1 text-sm text-gray-400">Цена рассчитана автоматически</p>
        </div>
        <span className="hidden text-xs text-gray-500 sm:block">Все цены в рублях</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {packages.map(({ amount, price }) => {
          const selected = selectedAmount === amount;
          return (
            <button
              key={amount}
              type="button"
              onClick={() => onSelect({ amount, price })}
              aria-pressed={selected}
              className={`relative rounded-2xl border p-4 text-left transition duration-200 hover:-translate-y-0.5 sm:p-5 ${selected ? 'border-yellow-400 bg-yellow-400/10 shadow-glow' : 'border-gray-700 bg-gray-800 hover:border-gray-500'}`}
            >
              {selected && <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-gray-950"><Check size={13} strokeWidth={3} /></span>}
              <span className="flex items-center gap-1.5 text-2xl font-extrabold text-white sm:text-3xl">
                {counts.format(amount)} <Star size={19} className="fill-yellow-400 text-yellow-400" />
              </span>
              <span className="mt-2 block text-sm font-semibold text-yellow-400">{rubles.format(price)} ₽</span>
              <span className="mt-1 block text-xs text-gray-500">{rubles.format(price / amount)} ₽ за звезду</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
