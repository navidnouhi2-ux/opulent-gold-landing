import { useEffect, useState } from "react";

/**
 * Fetches live precious metals spot prices in USD per troy ounce.
 *
 * Primary source: Stooq daily quotes via JSON wrapper (free, no API key).
 *   https://stooq.com/q/?s=xauusd  (gold), xagusd (silver), xpdusd (palladium)
 *
 * Fallback static values are used if the network call fails so the UI never
 * shows blanks. Each price refresh is timestamped and a cache-busting query
 * param avoids stale CDN responses.
 */
export type MetalKey = "gold" | "silver" | "palladium";

export type MetalQuote = {
  key: MetalKey;
  label: string;
  symbol: string;
  /** USD per troy oz */
  price: number;
  /** ISO timestamp of last update */
  updatedAt: string;
  /** True if value is from network (not fallback) */
  live: boolean;
};

const FALLBACK: Record<MetalKey, number> = {
  gold: 4613.2,
  silver: 80.84,
  palladium: 1439.0,
};

const SYMBOLS: Record<MetalKey, string> = {
  gold: "xauusd",
  silver: "xagusd",
  palladium: "xpdusd",
};

const LABELS: Record<MetalKey, string> = {
  gold: "Gold",
  silver: "Silver",
  palladium: "Palladium",
};

async function fetchOne(key: MetalKey): Promise<number | null> {
  // Stooq returns CSV: Symbol,Date,Time,Open,High,Low,Close,Volume
  // Example URL: https://stooq.com/q/l/?s=xauusd&f=sd2t2ohlcv&h&e=csv
  try {
    const sym = SYMBOLS[key];
    const url = `https://stooq.com/q/l/?s=${sym}&f=sd2t2ohlcv&h&e=csv&t=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const text = await res.text();
    const lines = text.trim().split(/\r?\n/);
    if (lines.length < 2) return null;
    const cols = lines[1].split(",");
    // Close is column index 6
    const close = parseFloat(cols[6]);
    if (!isFinite(close) || close <= 0) return null;
    return close;
  } catch {
    return null;
  }
}

export function useLiveMetalPrices(refreshMs = 60_000) {
  const [quotes, setQuotes] = useState<MetalQuote[]>(() =>
    (Object.keys(FALLBACK) as MetalKey[]).map((k) => ({
      key: k,
      label: LABELS[k],
      symbol: SYMBOLS[k].toUpperCase(),
      price: FALLBACK[k],
      updatedAt: new Date().toISOString(),
      live: false,
    })),
  );
  const [tickKey, setTickKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    async function refresh() {
      const keys: MetalKey[] = ["gold", "silver", "palladium"];
      const results = await Promise.all(keys.map(fetchOne));
      if (cancelled) return;
      const next: MetalQuote[] = keys.map((k, i) => ({
        key: k,
        label: LABELS[k],
        symbol: SYMBOLS[k].toUpperCase(),
        price: results[i] ?? FALLBACK[k],
        updatedAt: new Date().toISOString(),
        live: results[i] != null,
      }));
      setQuotes(next);
      setTickKey((t) => t + 1);
    }
    refresh();
    const id = window.setInterval(refresh, refreshMs);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [refreshMs]);

  return { quotes, tickKey };
}
