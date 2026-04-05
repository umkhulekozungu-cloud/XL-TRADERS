import React from 'react';
import { motion } from 'motion/react';
import { Bell, TrendingUp, TrendingDown, Clock, Shield, CheckCircle2, AlertTriangle } from 'lucide-react';

export const Signals = () => {
  const signals = [
    { pair: 'EUR/USD', type: 'BUY', entry: '1.0876', sl: '1.0840', tp: '1.0940', risk: 'Low', status: 'Active' },
    { pair: 'XAU/USD', type: 'BUY', entry: '2034.50', sl: '2025.00', tp: '2055.00', risk: 'Medium', status: 'Active' },
    { pair: 'BTC/USD', type: 'SELL', entry: '67420', sl: '68500', tp: '65000', risk: 'High', status: 'Closed', result: '+420 pips' },
    { pair: 'GBP/USD', type: 'SELL', entry: '1.2654', sl: '1.2710', tp: '1.2550', risk: 'Medium', status: 'Closed', result: '-56 pips' },
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-black text-white mb-6 uppercase">Trading Signals</h1>
          <p className="text-muted max-w-2xl mx-auto">Get professional trading signals delivered directly to your dashboard and mobile device.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center">
              <Bell className="text-gold mr-3" /> LATEST SIGNALS
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {signals.map((s, i) => (
                <div key={i} className={`bg-surface border rounded-2xl p-6 ${s.status === 'Active' ? 'border-gold/50 shadow-lg shadow-gold/5' : 'border-surface2 opacity-60'}`}>
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <div className="text-xl font-black text-white">{s.pair}</div>
                      <div className={`text-[10px] font-black uppercase tracking-widest ${s.type === 'BUY' ? 'text-green' : 'text-red'}`}>{s.type} SIGNAL</div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${s.status === 'Active' ? 'bg-green text-black' : 'bg-surface2 text-muted'}`}>
                      {s.status}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                      <div className="text-[10px] text-muted uppercase font-bold mb-1">Entry</div>
                      <div className="text-sm font-mono text-white font-bold">{s.entry}</div>
                    </div>
                    <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                      <div className="text-[10px] text-muted uppercase font-bold mb-1">SL</div>
                      <div className="text-sm font-mono text-red font-bold">{s.sl}</div>
                    </div>
                    <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                      <div className="text-[10px] text-muted uppercase font-bold mb-1">TP</div>
                      <div className="text-sm font-mono text-green font-bold">{s.tp}</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center text-xs text-muted">
                      <Clock size={14} className="mr-2" /> {s.status === 'Active' ? '2 hours ago' : 'Closed'}
                    </div>
                    {s.result && (
                      <div className={`text-xs font-bold ${s.result.includes('+') ? 'text-green' : 'text-red'}`}>
                        {s.result}
                      </div>
                    )}
                    {s.status === 'Active' && (
                      <button className="text-xs font-bold text-gold hover:underline">VIEW ANALYSIS →</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-surface border border-gold rounded-3xl p-8 shadow-2xl shadow-gold/5">
              <h3 className="text-2xl font-black text-white mb-6">SIGNAL SERVICE</h3>
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <CheckCircle2 className="text-green mt-1 mr-4 shrink-0" size={20} />
                  <div>
                    <div className="text-white font-bold">Daily Forex Signals</div>
                    <div className="text-xs text-muted">5-7 high-probability signals per week.</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="text-green mt-1 mr-4 shrink-0" size={20} />
                  <div>
                    <div className="text-white font-bold">SMS & Email Alerts</div>
                    <div className="text-xs text-muted">Instant notifications for every signal.</div>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="text-green mt-1 mr-4 shrink-0" size={20} />
                  <div>
                    <div className="text-white font-bold">Full Analysis</div>
                    <div className="text-xs text-muted">Detailed technical reasoning for each trade.</div>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-black/40 rounded-2xl border border-white/5 mb-8">
                <div className="text-xs text-muted uppercase font-bold mb-2">Pricing</div>
                <div className="text-3xl font-black text-white">$49<span className="text-sm text-muted font-normal">/month</span></div>
                <div className="text-[10px] text-gold font-bold mt-2">FREE FOR PRO & VIP ACCOUNTS</div>
              </div>
              <button className="btn-gold w-full">GET PREMIUM SIGNALS</button>
            </div>

            <div className="bg-surface border border-surface2 rounded-3xl p-8">
              <h4 className="text-white font-bold mb-4 flex items-center">
                <Shield className="text-blue mr-3" size={20} /> OUR PERFORMANCE
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Win Rate</span>
                  <span className="text-lg text-green font-bold">78%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Avg. Monthly Pips</span>
                  <span className="text-lg text-white font-bold">+1,240</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Risk/Reward</span>
                  <span className="text-lg text-white font-bold">1:2.5</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/30 p-8 rounded-3xl">
          <div className="flex items-start">
            <AlertTriangle className="text-amber-500 mr-6 shrink-0" size={32} />
            <div>
              <h4 className="text-amber-500 font-bold mb-2 uppercase tracking-widest">Signal Risk Disclosure</h4>
              <p className="text-sm text-amber-200/80 leading-relaxed">
                Trading signals are for informational purposes only. XL Traders does not guarantee any specific outcome or profit. Trading involves significant risk of loss. You should never trade with money you cannot afford to lose. Past performance of our signals is not indicative of future results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
