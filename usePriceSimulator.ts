import { useState, useEffect, useCallback } from 'react';

export interface Instrument {
  symbol: string;
  name: string;
  basePrice: number;
  volatility: number;
  category: 'Forex' | 'Stocks' | 'Indices' | 'Crypto' | 'Commodities';
  decimals: number;
}

export const INITIAL_INSTRUMENTS: Instrument[] = [
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', basePrice: 1.0876, volatility: 0.0002, category: 'Forex', decimals: 4 },
  { symbol: 'GBP/USD', name: 'British Pound / US Dollar', basePrice: 1.2654, volatility: 0.0002, category: 'Forex', decimals: 4 },
  { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', basePrice: 151.34, volatility: 0.02, category: 'Forex', decimals: 2 },
  { symbol: 'BTC/USD', name: 'Bitcoin / US Dollar', basePrice: 67420, volatility: 50, category: 'Crypto', decimals: 0 },
  { symbol: 'ETH/USD', name: 'Ethereum / US Dollar', basePrice: 3456, volatility: 5, category: 'Crypto', decimals: 2 },
  { symbol: 'XAU/USD', name: 'Gold / US Dollar', basePrice: 2034.50, volatility: 0.5, category: 'Commodities', decimals: 2 },
  { symbol: 'US30', name: 'Dow Jones 30', basePrice: 38920, volatility: 10, category: 'Indices', decimals: 0 },
  { symbol: 'NAS100', name: 'Nasdaq 100', basePrice: 17840, volatility: 8, category: 'Indices', decimals: 0 },
  { symbol: 'AAPL', name: 'Apple Inc.', basePrice: 182.50, volatility: 0.1, category: 'Stocks', decimals: 2 },
  { symbol: 'TSLA', name: 'Tesla, Inc.', basePrice: 172.30, volatility: 0.2, category: 'Stocks', decimals: 2 },
];

export function usePriceSimulator() {
  const [prices, setPrices] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});

  const updatePrices = useCallback(() => {
    setPrices((prev) => {
      const next: Record<string, { price: number; change: number; changePercent: number }> = { ...prev };
      INITIAL_INSTRUMENTS.forEach((inst) => {
        const current = prev[inst.symbol] || { price: inst.basePrice, change: 0, changePercent: 0 };
        const movement = (Math.random() - 0.5) * inst.volatility * 2;
        const newPrice = current.price + movement;
        
        // Mean reversion logic
        const drift = (inst.basePrice - newPrice) * 0.01;
        const finalPrice = newPrice + drift;
        
        const change = finalPrice - inst.basePrice;
        const changePercent = (change / inst.basePrice) * 100;
        
        next[inst.symbol] = {
          price: finalPrice,
          change,
          changePercent,
        };
      });
      return next;
    });
  }, []);

  useEffect(() => {
    updatePrices();
    const interval = setInterval(updatePrices, 3000);
    return () => clearInterval(interval);
  }, [updatePrices]);

  return prices;
}
