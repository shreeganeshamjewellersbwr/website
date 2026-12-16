import React, { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import SilverHouse from './components/SilverHouse';
import LiveStockSection from './components/LiveStockSection';
import Signature from './components/Signature';
import Pricing from './components/Pricing';
import OurPromise from './components/OurPromise';
import Visit from './components/Visit';
import Footer from './components/Footer';
import { houses, whatsapp } from './data/site';
import { useStock } from './hooks/useStock';

export default function App() {
  const { data } = useStock();
  // a collection's "See in the showroom" filters the live list
  const [focus, setFocus] = useState(null);

  // live pieces per collection
  const counts = useMemo(() => {
    const out = {};
    for (const h of houses) out[h.id] = (data?.items ?? []).filter((it) => h.segments.includes(it.segmentId)).length;
    return out;
  }, [data]);

  return (
    <div className="min-h-screen bg-night">
      <Header />
      <main>
        <Hero />
        <SilverHouse
          counts={counts}
          onSeeLive={(h) => {
            setFocus({ ...h });
            requestAnimationFrame(() => document.getElementById('in-store')?.scrollIntoView({ behavior: 'smooth' }));
          }}
        />
        <LiveStockSection data={data} focus={focus} onClearFocus={() => setFocus(null)} />
        <Signature />
        <Pricing />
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
