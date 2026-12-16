import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import LiveStockSection from './components/LiveStockSection';
import Signature from './components/Signature';
import OurPromise from './components/OurPromise';
import Visit from './components/Visit';
import Footer from './components/Footer';
import { whatsapp } from './data/site';

export default function App() {
  // a collection tapped in "Our Collections" filters the live showroom list
  const [focus, setFocus] = useState(null);

  return (
    <div className="min-h-screen bg-night">
      <Header />
      <main>
        <Hero />
        <Collections
          onPick={(c) => {
            setFocus({ ...c });
            document.getElementById('in-store')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        <LiveStockSection focus={focus} onClearFocus={() => setFocus(null)} />
        <Signature />
        <OurPromise />
        <Visit />
      </main>
      <Footer />

      <a
        href={whatsapp()}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_12px_30px_-8px_rgba(16,185,129,0.6)] transition-transform hover:scale-105"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle className="size-6" />
      </a>
    </div>
  );
}
