import React from 'react';
import { motion } from 'motion/react';
import { Laptop, Smartphone, Globe, Download, CheckCircle2, Zap, BarChart3, Shield } from 'lucide-react';

export const Platforms = () => {
  const platforms = [
    {
      name: 'MetaTrader 4',
      tagline: 'The world\'s most popular trading platform.',
      desc: 'MT4 is the industry standard for Forex trading, offering advanced technical analysis, flexible trading systems, and algorithmic trading with Expert Advisors.',
      features: ['30 Technical Indicators', '9 Timeframes', 'Expert Advisors (EAs)', 'One-click Trading', 'Advanced Charting'],
      color: 'blue',
      recommended: false
    },
    {
      name: 'MetaTrader 5',
      tagline: 'Next-generation multi-asset trading platform.',
      desc: 'MT5 offers superior tools for comprehensive price analysis, use of algorithmic trading applications, and copy trading. Perfect for the modern multi-asset trader.',
      features: ['38 Technical Indicators', '21 Timeframes', 'Depth of Market (DOM)', 'Economic Calendar', 'More Order Types'],
      color: 'gold',
      recommended: true
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-black text-white mb-6 uppercase">Trading Platforms</h1>
          <p className="text-muted max-w-2xl mx-auto">Access the global markets from any device with our industry-leading MT4 and MT5 platforms.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {platforms.map((p, i) => (
            <div key={i} className={`bg-surface border-2 rounded-3xl p-10 relative overflow-hidden ${p.recommended ? 'border-gold shadow-2xl shadow-gold/10' : 'border-surface2'}`}>
              {p.recommended && (
                <div className="absolute top-6 right-6 bg-gold text-black text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest">
                  Recommended
                </div>
              )}
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${p.color === 'gold' ? 'bg-gold text-black' : 'bg-blue text-white'}`}>
                <BarChart3 size={32} />
              </div>
              <h2 className="text-3xl font-black text-white mb-2">{p.name}</h2>
              <p className="text-gold font-bold mb-6">{p.tagline}</p>
              <p className="text-muted mb-8 leading-relaxed">{p.desc}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {p.features.map((f, j) => (
                  <div key={j} className="flex items-center text-sm text-white">
                    <CheckCircle2 size={16} className="text-green mr-3 shrink-0" /> {f}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <button className="flex items-center justify-center space-x-2 bg-surface2 hover:bg-white/10 text-white py-3 rounded-lg transition-all">
                  <Laptop size={18} /> <span className="text-xs font-bold">Windows</span>
                </button>
                <button className="flex items-center justify-center space-x-2 bg-surface2 hover:bg-white/10 text-white py-3 rounded-lg transition-all">
                  <Laptop size={18} /> <span className="text-xs font-bold">macOS</span>
                </button>
                <button className="flex items-center justify-center space-x-2 bg-surface2 hover:bg-white/10 text-white py-3 rounded-lg transition-all">
                  <Smartphone size={18} /> <span className="text-xs font-bold">iOS</span>
                </button>
                <button className="flex items-center justify-center space-x-2 bg-surface2 hover:bg-white/10 text-white py-3 rounded-lg transition-all">
                  <Smartphone size={18} /> <span className="text-xs font-bold">Android</span>
                </button>
                <button className="col-span-2 sm:col-span-1 flex items-center justify-center space-x-2 bg-gold text-black py-3 rounded-lg font-bold transition-all hover:opacity-90">
                  <Globe size={18} /> <span className="text-xs font-bold">Web Trader</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface rounded-3xl border border-surface2 p-12 text-center">
          <h3 className="text-3xl font-black text-white mb-8">HOW TO CONNECT TO XL TRADERS</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {[
              { step: '1', title: 'Open Account', desc: 'Register for a live or demo account.' },
              { step: '2', title: 'Download', desc: 'Install MT4 or MT5 on your device.' },
              { step: '3', title: 'Enter Server', desc: 'Enter XL Traders server details.' },
              { step: '4', title: 'Start Trading', desc: 'Login and execute your first trade.' },
            ].map((s, i) => (
              <div key={i} className="relative z-10">
                <div className="w-12 h-12 bg-gold text-black rounded-full flex items-center justify-center text-xl font-black mx-auto mb-6 shadow-lg shadow-gold/20">
                  {s.step}
                </div>
                <h4 className="text-white font-bold mb-2">{s.title}</h4>
                <p className="text-xs text-muted">{s.desc}</p>
              </div>
            ))}
            {/* Connector line */}
            <div className="hidden md:block absolute top-6 left-0 right-0 h-0.5 bg-surface2 -z-0" />
          </div>
          
          <div className="mt-16 p-8 bg-black/40 rounded-2xl border border-white/5 inline-block text-left">
            <h4 className="text-gold font-bold text-sm mb-4 uppercase tracking-widest">Server Details</h4>
            <div className="space-y-4">
              <div className="flex justify-between space-x-12">
                <span className="text-muted text-xs">XL Traders MT4 Server:</span>
                <span className="text-white font-mono text-xs font-bold">xltraders-live.mt4.com:443</span>
              </div>
              <div className="flex justify-between space-x-12">
                <span className="text-muted text-xs">XL Traders MT5 Server:</span>
                <span className="text-white font-mono text-xs font-bold">xltraders-live.mt5.com:443</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
