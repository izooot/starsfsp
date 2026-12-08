import { useState } from 'react';
import { LoaderCircle, Send, ShieldCheck, Star } from 'lucide-react';
import WebApp from '@twa-dev/sdk';

const rubles = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });

export default function CheckoutForm({ selectedPackage, firstName }) {
  const [name, setName] = useState(firstName);
  const [telegram, setTelegram] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Keep the input in sync if Telegram's user profile is populated after mount.
  if (firstName && !name) setName(firstName);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    if (!selectedPackage) {
      setError('Сначала выберите пакет звёзд.');
      return;
    }
    if (!name.trim() || !telegram.trim()) {
      setError('Укажите имя и ваш Telegram для связи.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), telegram: telegram.trim(), amount: selectedPackage.amount }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.error || 'Не удалось отправить заявку. Попробуйте позже.');

      WebApp.showAlert('Заявка отправлена! Мы свяжемся с вами.');
      WebApp.close();
    } catch (submitError) {
      setError(submitError.message || 'Не удалось отправить заявку. Попробуйте позже.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-gray-700/80 bg-gray-800 p-5 shadow-xl shadow-black/10 sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Оставить заявку</h2>
          <p className="mt-1 text-sm text-gray-400">Оплата пока не требуется</p>
        </div>
        {selectedPackage ? (
          <div className="shrink-0 rounded-xl bg-gray-900 px-3 py-2 text-right">
            <div className="flex items-center justify-end gap-1 text-sm font-bold text-white"><Star size={14} className="fill-yellow-400 text-yellow-400" /> {selectedPackage.amount.toLocaleString('ru-RU')}</div>
            <div className="mt-0.5 text-xs font-semibold text-yellow-400">{rubles.format(selectedPackage.price)} ₽</div>
          </div>
        ) : <span className="rounded-xl bg-gray-900 px-3 py-2 text-xs text-gray-500">Пакет не выбран</span>}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-300">Ваше имя</span>
          <input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} autoComplete="name" placeholder="Как к вам обращаться?" className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-white placeholder:text-gray-600" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-gray-300">Telegram</span>
          <input value={telegram} onChange={(event) => setTelegram(event.target.value)} maxLength={100} autoComplete="username" placeholder="@username или номер телефона" className="w-full rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-white placeholder:text-gray-600" />
        </label>
        {error && <p role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
        <button type="submit" disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-500 px-4 py-3.5 font-bold text-black transition hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? <LoaderCircle size={18} className="animate-spin" /> : <Send size={17} />}
          {isSubmitting ? 'Отправляем…' : 'Отправить заявку'}
        </button>
        <p className="flex items-center justify-center gap-1.5 text-center text-xs text-gray-500"><ShieldCheck size={14} /> Данные используются только для обработки заявки</p>
      </form>
    </div>
  );
}
