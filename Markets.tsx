import React from 'react';
import { usePriceSimulator, INITIAL_INSTRUMENTS } from '../hooks/usePriceSimulator';
import { formatPrice } from '../lib/utils';
import { Search, TrendingUp, TrendingDown, Info } from 'lucide-react';

export const Markets = () => {
  const prices = usePriceSimulator();
  const [activeTab, setActiveTab] = React.useState('Forex');
  const [search, setSearch] = React.useState('');

  const categories = ['Forex', 'Stocks', 'Indices', 'Crypto', 'Commodities'];
  const filteredInstruments = INITIAL_INSTRUMENTS.filter(i => 
    i.category === activeTab && 
    (i.symbol.toLowerCase().includes(search.toLowerCase()) || i.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-white mb-6 uppercase">Market Overview</h1>
          <p className="text-muted max-w-2xl mx-auto">Trade over 500+ instruments with tight spreads and lightning-fast execution.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${activeTab === cat ? 'bg-gold text-black' : 'bg-surface text-white hover:bg-surface2'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
            <input
              type="text"
              placeholder="Search instruments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-surface border border-surface2 rounded-full py-3 pl-12 pr-6 text-white focus:border-gold outline-hidden"
            />
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-surface2 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-surface2 bg-black/40">
                  <th className="px-6 py-5 text-muted text-xs uppercase font-bold">Instrument</th>
                  <th className="px-6 py-5 text-muted text-xs uppercase font-bold">Bid</th>
                  <th className="px-6 py-5 text-muted text-xs uppercase font-bold">Ask</th>
                  <th className="px-6 py-5 text-muted text-xs uppercase font-bold">Spread</th>
                  <th className="px-6 py-5 text-muted text-xs uppercase font-bold">24h Change</th>
                  <th className="px-6 py-5 text-muted text-xs uppercase font-bold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredInstruments.map(inst => {
                  const data = prices[inst.symbol] || { price: inst.basePrice, change: 0, changePercent: 0 };
                  const isUp = data.change >= 0;
                  return (
                    <tr key={inst.symbol} className="border-b border-surface2 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-6">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-surface2 flex items-center justify-center text-gold font-bold text-sm mr-4">
                            {inst.symbol.substring(0, 2)}
                          </div>
                          <div>
                            <div className="text-white font-bold">{inst.symbol}</div>
                            <div className="text-muted text-xs">{inst.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6 font-mono text-white">{formatPrice(data.price - 0.0002, inst.decimals)}</td>
                      <td className="px-6 py-6 font-mono text-white">{formatPrice(data.price + 0.0002, inst.decimals)}</td>
                      <td className="px-6 py-6 font-mono text-gold">0.2 pips</td>
                      <td className={`px-6 py-6 font-mono flex items-center ${isUp ? 'text-green' : 'text-red'}`}>
                        {isUp ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
                        {isUp ? '+' : ''}{data.changePercent.toFixed(2)}%
                      </td>
                      <td className="px-6 py-6">
                        <button className="btn-gold px-6 py-2 text-xs">TRADE</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-surface p-6 rounded-xl border border-surface2 flex items-start space-x-4">
            <div className="p-3 bg-blue/10 rounded-lg text-blue"><Info size={24} /></div>
            <div>
              <h4 className="text-white font-bold mb-1">Tight Spreads</h4>
              <p className="text-xs text-muted">Enjoy spreads from 0.0 pips on major currency pairs with our Pro account.</p>
            </div>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-surface2 flex items-start space-x-4">
            <div className="p-3 bg-green/10 rounded-lg text-green"><TrendingUp size={24} /></div>
            <div>
              <h4 className="text-white font-bold mb-1">High Leverage</h4>
              <p className="text-xs text-muted">Trade with leverage up to 1:500 on Forex and Commodities.</p>
            </div>
          </div>
          <div className="bg-surface p-6 rounded-xl border border-surface2 flex items-start space-x-4">
            <div className="p-3 bg-purple/10 rounded-lg text-purple"><Search size={24} /></div>
            <div>
              <h4 className="text-white font-bold mb-1">Deep Liquidity</h4>
              <p className="text-xs text-muted">Access institutional-grade liquidity for better fill rates and execution.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
