import React from 'react';
import { motion } from 'motion/react';
import { Zap, Shield, Globe, BarChart3, Smartphone, Laptop, CheckCircle2, ArrowRight, Star, Headset } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePriceSimulator, INITIAL_INSTRUMENTS } from '../hooks/usePriceSimulator';
import { formatPrice } from '../lib/utils';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 candlestick-bg opacity-20"></div>
      <div className="absolute inset-0 bg-linear-to-b from-black via-black/80 to-dark"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-1 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-bold mb-6">
            <Shield size={16} className="mr-2" />
            🏆 Regulated Global Broker
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
            TRADE THE WORLD'S MARKETS <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gold to-orange">WITH XL TRADERS.</span>
          </h1>
          <p className="text-xl text-muted mb-10 max-w-xl">
            Forex, Stocks, Indices and Crypto — all on MT4 & MT5. Tight spreads, fast execution, 24/7 support.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <Link to="/register" className="btn-gold text-center text-lg">OPEN FREE ACCOUNT</Link>
            <Link to="/register?demo=true" className="btn-outline-gold text-center text-lg">TRY DEMO ACCOUNT</Link>
          </div>
          <div className="grid grid-cols-3 gap-4 text-xs text-muted font-medium">
            <div className="flex items-center"><Zap size={14} className="text-gold mr-2" /> Instant activation</div>
            <div className="flex items-center"><CheckCircle2 size={14} className="text-gold mr-2" /> No min deposit</div>
            <div className="flex items-center"><BarChart3 size={14} className="text-gold mr-2" /> 1:500 Leverage</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="bg-surface2/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red" />
                <div className="w-3 h-3 rounded-full bg-gold" />
                <div className="w-3 h-3 rounded-full bg-green" />
              </div>
              <div className="text-xs text-muted font-mono">XL TRADERS TERMINAL v5.0</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-black/40 p-4 rounded-lg border border-white/5">
                <div className="text-xs text-muted mb-1">Account Balance</div>
                <div className="text-2xl font-mono text-green font-bold">$10,000.00</div>
              </div>
              <div className="bg-black/40 p-4 rounded-lg border border-white/5">
                <div className="text-xs text-muted mb-1">Equity</div>
                <div className="text-2xl font-mono text-white font-bold">$10,234.50</div>
              </div>
            </div>

            <div className="h-48 bg-black/60 rounded-lg border border-white/5 mb-6 relative overflow-hidden">
              <div className="absolute inset-0 flex items-end justify-around px-4 pb-4">
                {[40, 60, 45, 70, 55, 80, 65, 90, 75, 100].map((h, i) => (
                  <div key={i} className="w-4 bg-green/40 rounded-t-sm" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="absolute top-4 left-4 text-xs font-bold text-white bg-green/20 px-2 py-1 rounded">EUR/USD BUY +$234.50</div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs p-3 bg-white/5 rounded border border-white/5">
                <span className="text-white font-bold">XAU/USD</span>
                <span className="text-blue font-bold">BUY 0.50</span>
                <span className="text-green font-mono">+$567.20</span>
              </div>
              <div className="flex justify-between items-center text-xs p-3 bg-white/5 rounded border border-white/5">
                <span className="text-white font-bold">BTC/USD</span>
                <span className="text-red font-bold">SELL 0.01</span>
                <span className="text-red font-mono">-$45.10</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <button className="bg-green py-3 rounded-lg font-bold text-black hover:opacity-90">BUY</button>
              <button className="bg-red py-3 rounded-lg font-bold text-white hover:opacity-90">SELL</button>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue/20 rounded-full blur-3xl" />
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-surface/50 backdrop-blur-md border-t border-surface2 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap justify-around gap-8">
          {[
            { label: 'Countries', val: '50+' },
            { label: 'Instruments', val: '500+' },
            { label: 'Spreads from', val: '0.0 Pips' },
            { label: 'Execution', val: '0.1ms' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-black text-white">{stat.val}</div>
              <div className="text-xs text-muted uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MarketTable = () => {
  const prices = usePriceSimulator();
  const [activeTab, setActiveTab] = React.useState('Forex');

  const categories = ['Forex', 'Stocks', 'Indices', 'Crypto', 'Commodities'];
  const filteredInstruments = INITIAL_INSTRUMENTS.filter(i => i.category === activeTab);

  return (
    <section className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gold font-bold tracking-widest uppercase mb-4">Live Markets</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">TRADE THE GLOBAL MARKETS</h3>
          <p className="text-muted max-w-2xl mx-auto">Real-time pricing on over 500 instruments. Tight spreads and lightning-fast execution on every trade.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === cat ? 'bg-gold text-black shadow-lg shadow-gold/20' : 'bg-surface text-white hover:bg-surface2'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="bg-surface rounded-2xl border border-surface2 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-surface2 bg-black/20">
                  <th className="px-6 py-4 text-muted text-xs uppercase font-bold">Instrument</th>
                  <th className="px-6 py-4 text-muted text-xs uppercase font-bold">Bid</th>
                  <th className="px-6 py-4 text-muted text-xs uppercase font-bold">Ask</th>
                  <th className="px-6 py-4 text-muted text-xs uppercase font-bold">Change</th>
                  <th className="px-6 py-4 text-muted text-xs uppercase font-bold">Action</th>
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
                          <div className="w-8 h-8 rounded-full bg-surface2 flex items-center justify-center text-gold font-bold text-xs mr-3">
                            {inst.symbol.substring(0, 2)}
                          </div>
                          <div>
                            <div className="text-white font-bold">{inst.symbol}</div>
                            <div className="text-muted text-[10px]">{inst.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6 font-mono text-white">{formatPrice(data.price - 0.0002, inst.decimals)}</td>
                      <td className="px-6 py-6 font-mono text-white">{formatPrice(data.price + 0.0002, inst.decimals)}</td>
                      <td className={`px-6 py-6 font-mono ${isUp ? 'text-green' : 'text-red'}`}>
                        {isUp ? '+' : ''}{data.changePercent.toFixed(2)}%
                      </td>
                      <td className="px-6 py-6">
                        <Link to="/register" className="px-4 py-2 bg-surface2 text-white text-xs font-bold rounded hover:bg-gold hover:text-black transition-all">
                          TRADE
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { icon: Zap, title: 'Ultra-Fast Execution', desc: '0.1ms average execution speed for minimal slippage.', color: 'text-gold' },
    { icon: BarChart3, title: '500+ Instruments', desc: 'Trade Forex, Stocks, Indices, Crypto and Commodities.', color: 'text-blue' },
    { icon: Shield, title: 'Segregated Funds', desc: 'Client funds held in top-tier global banks separately.', color: 'text-green' },
    { icon: Globe, title: 'Global Reach', desc: 'Serving traders in over 50 countries worldwide.', color: 'text-purple' },
    { icon: Smartphone, title: 'Mobile Trading', desc: 'Full-featured MT4 & MT5 apps for iOS and Android.', color: 'text-cyan' },
    { icon: Headset, title: '24/7 Support', desc: 'Multilingual expert support whenever markets are open.', color: 'text-orange' },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gold font-bold tracking-widest uppercase mb-4">Why Choose Us</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">THE XL TRADERS ADVANTAGE</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="trading-card group">
              <div className={`${f.color} mb-6 group-hover:scale-110 transition-transform`}>
                <f.icon size={48} />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">{f.title}</h4>
              <p className="text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AccountTypes = () => {
  const accounts = [
    { name: 'STANDARD', min: '$100', spread: '1.0 Pip', lev: '1:500', comm: 'No Commission', color: 'border-blue', btn: 'bg-blue' },
    { name: 'PRO', min: '$500', spread: '0.1 Pip', lev: '1:500', comm: '$3.5 / Lot', color: 'border-gold', btn: 'bg-gold text-black', popular: true },
    { name: 'VIP', min: '$5,000', spread: '0.0 Pip', lev: '1:200', comm: '$2.0 / Lot', color: 'border-purple', btn: 'bg-purple' },
    { name: 'ISLAMIC', min: '$100', spread: '1.2 Pip', lev: '1:500', comm: 'Swap-Free', color: 'border-green', btn: 'bg-green text-black' },
  ];

  return (
    <section className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gold font-bold tracking-widest uppercase mb-4">Account Types</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">FIND YOUR PERFECT ACCOUNT</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {accounts.map((acc, i) => (
            <div key={i} className={`bg-surface border-2 rounded-2xl p-8 relative flex flex-col ${acc.color} ${acc.popular ? 'scale-105 shadow-2xl shadow-gold/10' : ''}`}>
              {acc.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black text-xs font-black px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <h4 className="text-2xl font-black text-white mb-8 text-center">{acc.name}</h4>
              <div className="space-y-6 mb-10 flex-grow">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Min Deposit</span>
                  <span className="text-white font-bold">{acc.min}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Spreads from</span>
                  <span className="text-white font-bold">{acc.spread}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Leverage</span>
                  <span className="text-white font-bold">{acc.lev}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Commission</span>
                  <span className="text-white font-bold">{acc.comm}</span>
                </div>
                <div className="pt-6 border-t border-surface2 space-y-3">
                  {['MT4 & MT5 Access', '24/7 Support', 'Fast Execution', 'Expert Advisors'].map((feat, j) => (
                    <div key={j} className="flex items-center text-xs text-muted">
                      <CheckCircle2 size={14} className="text-green mr-2" /> {feat}
                    </div>
                  ))}
                </div>
              </div>
              <Link to="/register" className={`w-full py-4 rounded-lg font-bold text-center transition-all hover:opacity-90 ${acc.btn}`}>
                OPEN ACCOUNT
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  return (
    <div>
      <Hero />
      <MarketTable />
      <Features />
      <AccountTypes />
      
      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-black to-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">READY TO START TRADING?</h2>
          <p className="text-xl text-muted mb-12 max-w-2xl mx-auto">Join 50,000+ traders worldwide and experience the XL Traders difference today.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/register" className="btn-gold px-12 py-4 text-xl">CREATE MY ACCOUNT</Link>
            <Link to="/contact" className="btn-outline-gold px-12 py-4 text-xl">TALK TO AN EXPERT</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
