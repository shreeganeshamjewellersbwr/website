import React, { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import MobileBar from './components/MobileBar';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Piece from './pages/Piece';
import { collections, signature, store } from './data/site';
import { products } from './data/products';
import { useStock } from './hooks/useStock';
import { usePath } from './router';

/* which page an address shows */
function route(path) {
  const [, first, second] = path.split('?')[0].split('/').map((p) => decodeURIComponent(p || ''));
  if (first === 'collections') return { page: 'collection', id: collections.some((c) => c.id === second) ? second : 'jewellery' };
  if (first === 'piece' && second) return { page: 'piece', id: second };
  return { page: 'home' };
}

function titleOf(r) {
  if (r.page === 'collection') return `${collections.find((c) => c.id === r.id).title} | ${store.name}, Beawar`;
  if (r.page === 'piece') return `${(signature.find((p) => p.id === r.id) ?? products.find((p) => p.id === r.id))?.name ?? `Piece ${r.id}`} | ${store.name}`;
  return `${store.name} | 92.5 & 999 Silver in Beawar`;
}

export default function App() {
  const { data, failed } = useStock();
  const r = route(usePath());

  useEffect(() => {
    document.title = titleOf(r);
  }, [r.page, r.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const pieceText = r.page === 'piece' ? `Namaste ${store.name}, please share the price of this piece: ${window.location.href}` : undefined;

  return (
    <div className="min-h-screen bg-ivory font-sans leading-[1.6] text-ink">
      <Header back={r.page !== 'home'} overlay={r.page === 'home'} />
      <main>
        {r.page === 'home' && <Home stock={data} />}
        {r.page === 'collection' && <Collection key={r.id + window.location.search} id={r.id} stock={data} />}
        {r.page === 'piece' && <Piece key={r.id} id={r.id} stock={data} loading={!data && !failed} />}
      </main>
      <Footer />
      <MobileBar text={pieceText} afterHero={r.page === 'home'} />
    </div>
  );
}
