import { useEffect, useState } from 'react';
import WebApp from '@twa-dev/sdk';
import Header from './components/Header.jsx';
import StarPackages from './components/StarPackages.jsx';
import CheckoutForm from './components/CheckoutForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [firstName, setFirstName] = useState('');

  useEffect(() => {
    try {
      WebApp.ready();
      WebApp.expand();
      setFirstName(WebApp.initDataUnsafe?.user?.first_name ?? '');
    } catch (error) {
      // The app can also be previewed in a regular browser without Telegram context.
      console.info('Telegram WebApp context is unavailable.');
    }
  }, []);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 pb-8 pt-5 sm:px-6 sm:pt-8">
      <Header />
      <main className="flex-1">
        <section className="mx-auto max-w-2xl pb-8 pt-10 text-center sm:pb-10 sm:pt-14">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1.5 text-xs font-semibold text-yellow-300">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> Быстрая заявка · 1 звезда = 1,4 ₽
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            Telegram <span className="text-yellow-400">Stars</span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-gray-400 sm:text-lg">
            Выберите пакет звёзд и оставьте заявку. Мы свяжемся с вами в Telegram для подтверждения заказа.
          </p>
        </section>

        <StarPackages selectedAmount={selectedPackage?.amount} onSelect={setSelectedPackage} />

        <section id="checkout" className="mx-auto mt-8 max-w-xl scroll-mt-6">
          <CheckoutForm selectedPackage={selectedPackage} firstName={firstName} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
