import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, Shield, Zap, Headset, Facebook, Twitter, Instagram, Linkedin, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePriceSimulator, INITIAL_INSTRUMENTS } from '../hooks/usePriceSimulator';
import { formatPrice } from '../lib/utils';

const TickerTape = () => {
  const prices = usePriceSimulator();
  const tickerItems = [...INITIAL_INSTRUMENTS, ...INITIAL_INSTRUMENTS];

  return (
    <div className="bg-black border-b border-surface2 h-10 overflow-hidden flex items-center relative z-50">
      <div className="flex whitespace-nowrap animate-ticker">
        {tickerItems.map((item, idx) => {
          const data = prices[item.symbol];
          if (!data) return null;
          const isUp = data.change >= 0;
          return (
            <div key={`${item.symbol}-${idx}`} className="flex items-center px-6 border-r border-surface2">
              <span className="text-white font-bold mr-2">{item.symbol}</span>
              <span className={`font-mono ${isUp ? 'text-green' : 'text-red'}`}>
                {formatPrice(data.price, item.decimals)}
              </span>
              <span className={`ml-2 text-xs ${isUp ? 'text-green' : 'text-red'}`}>
                {isUp ? '▲' : '▼'} {Math.abs(data.changePercent).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Markets', href: '/markets' },
    { name: 'Platforms', href: '/platforms' },
    { name: 'Accounts', href: '/accounts' },
    { name: 'Education', href: '/education' },
    { name: 'Signals', href: '/signals' },
  ];

  return (
    <nav className={`fixed top-10 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-dark/95 backdrop-blur-md border-b-2 border-gold shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex flex-col">
            <div className="flex items-baseline">
              <span className="text-gold text-3xl font-black tracking-tighter">XL</span>
              <span className="text-white text-2xl font-bold ml-1">TRADERS</span>
            </div>
            <span className="text-[10px] text-muted uppercase tracking-[0.2em] -mt-1">Global Broker</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.href} className="text-white hover:text-gold font-medium transition-colors">
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/login" className="text-gold font-bold px-6 py-2 border border-gold rounded-md hover:bg-gold hover:text-black transition-all">
              LOGIN
            </Link>
            <Link to="/register" className="btn-gold">
              OPEN ACCOUNT
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-dark border-b border-surface2"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.href} onClick={() => setIsOpen(false)} className="block text-white text-xl font-bold py-2">
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col space-y-4">
                <Link to="/login" className="btn-outline-gold text-center">LOGIN</Link>
                <Link to="/register" className="btn-gold text-center">OPEN ACCOUNT</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-surface2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-baseline mb-6">
            <span className="text-gold text-3xl font-black tracking-tighter">XL</span>
            <span className="text-white text-2xl font-bold ml-1">TRADERS</span>
          </Link>
          <p className="text-muted mb-8 max-w-sm">
            Trade Everything. Trade Smarter. Global multi-asset broker offering Forex, Stocks, Indices and Cryptocurrency trading for both retail and professional traders worldwide.
          </p>
          <div className="flex space-x-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 bg-surface rounded-full flex items-center justify-center text-white hover:bg-gold hover:text-black transition-all">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Markets</h4>
          <ul className="space-y-4 text-muted">
            <li><Link to="/markets?cat=forex" className="hover:text-gold transition-colors">Forex Trading</Link></li>
            <li><Link to="/markets?cat=stocks" className="hover:text-gold transition-colors">Stock CFDs</Link></li>
            <li><Link to="/markets?cat=indices" className="hover:text-gold transition-colors">Indices</Link></li>
            <li><Link to="/markets?cat=crypto" className="hover:text-gold transition-colors">Cryptocurrencies</Link></li>
            <li><Link to="/markets?cat=commodities" className="hover:text-gold transition-colors">Commodities</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-muted">
            <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            <li><Link to="/legal" className="hover:text-gold transition-colors">Legal Documents</Link></li>
            <li><Link to="/careers" className="hover:text-gold transition-colors">Careers</Link></li>
            <li><Link to="/partners" className="hover:text-gold transition-colors">Partnership</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-muted">
            <li><Link to="/help" className="hover:text-gold transition-colors">Help Center</Link></li>
            <li><Link to="/faq" className="hover:text-gold transition-colors">FAQ</Link></li>
            <li><Link to="/education" className="hover:text-gold transition-colors">Education</Link></li>
            <li><Link to="/signals" className="hover:text-gold transition-colors">Trading Signals</Link></li>
            <li><Link to="/status" className="hover:text-gold transition-colors">System Status</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-10 border-t border-surface2">
        <div className="bg-amber-500/10 border border-amber-500/30 p-6 rounded-lg mb-10">
          <div className="flex items-start">
            <AlertTriangle className="text-amber-500 mr-4 shrink-0" size={24} />
            <p className="text-xs text-amber-200/80 leading-relaxed">
              <span className="font-bold text-amber-500 block mb-1">RISK WARNING:</span>
              Trading Forex, CFDs and Cryptocurrencies involves significant risk of loss and may not be suitable for all investors. You could lose more than your initial investment. Ensure you understand the risks involved before trading. Past performance is not indicative of future results. XL Traders is not responsible for any trading losses.
            </p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center text-muted text-xs">
          <p>© 2026 XL Traders Global. All rights reserved. Regulated by [Regulatory Body Name] License No: [License Number]</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
            <a href="#" className="hover:text-gold">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <TickerTape />
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
