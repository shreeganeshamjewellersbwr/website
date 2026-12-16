import { useEffect, useState } from 'react';

/* the showroom's live stock, from the shop's own app (same database as its bills) */
const STOCK_URL = import.meta.env.VITE_STOCK_URL || 'https://shreeganeshamjewellersapp.vercel.app/api/public/stock';

export function useStock() {
  const [state, setState] = useState({ data: null, failed: false });
  useEffect(() => {
    const ctl = new AbortController();
    fetch(STOCK_URL, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) => setState({ data, failed: false }))
      .catch((e) => e.name !== 'AbortError' && setState({ data: null, failed: true }));
    return () => ctl.abort();
  }, []);
  return state;
}
