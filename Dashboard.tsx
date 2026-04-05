import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  BarChart2, 
  History, 
  ArrowUpCircle, 
  ArrowDownCircle, 
  Bell, 
  Settings, 
  LogOut, 
  ChevronDown, 
  TrendingUp, 
  TrendingDown,
  Clock,
  Wallet,
  Activity,
  User
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePriceSimulator, INITIAL_INSTRUMENTS } from '../hooks/usePriceSimulator';
import { formatPrice } from '../lib/utils';

const Sidebar = () => {
  const links = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: BarChart2, label: 'Markets' },
    { icon: History, label: 'History' },
    { icon: ArrowUpCircle, label: 'Deposit' },
    { icon: ArrowDownCircle, label: 'Withdraw' },
    { icon: Bell, label: 'Signals' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-dark border-r border-surface2 flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-surface2">
        <Link to="/" className="flex items-baseline">
          <span className="text-gold text-2xl font-black tracking-tighter">XL</span>
          <span className="text-white text-xl font-bold ml-1">TRADERS</span>
        </Link>
      </div>
      <nav className="flex-grow p-4 space-y-2">
        {links.map((link, i) => (
          <button
            key={i}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${link.active ? 'bg-gold text-black font-bold' : 'text-muted hover:bg-surface hover:text-white'}`}
          >
            <link.icon size={20} />
            <span>{link.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-surface2">
        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red hover:bg-red/10 transition-all">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

const Header = () => {
  return (
    <header className="h-20 bg-dark border-b border-surface2 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex items-center space-x-8">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
          <span className="text-xs text-muted font-bold uppercase">Live Server</span>
        </div>
        <div className="flex space-x-6">
          <div>
            <div className="text-[10px] text-muted uppercase font-bold">Balance</div>
            <div className="text-lg font-mono text-white font-bold">$10,000.00</div>
          </div>
          <div>
            <div className="text-[10px] text-muted uppercase font-bold">Equity</div>
            <div className="text-lg font-mono text-green font-bold">$10,234.50</div>
          </div>
          <div>
            <div className="text-[10px] text-muted uppercase font-bold">Margin Level</div>
            <div className="text-lg font-mono text-gold font-bold">245%</div>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="text-muted hover:text-white relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red rounded-full" />
        </button>
        <div className="flex items-center space-x-3 pl-6 border-l border-surface2">
          <div className="text-right">
            <div className="text-xs text-white font-bold">John Doe</div>
            <div className="text-[10px] text-gold font-bold uppercase">Pro Account</div>
          </div>
          <div className="w-10 h-10 rounded-full bg-surface2 flex items-center justify-center text-white">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

const TradingChart = () => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const prices = usePriceSimulator();
  const [selectedSymbol, setSelectedSymbol] = React.useState('EUR/USD');

  // Simple candlestick drawing logic
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = '#252540';
    ctx.lineWidth = 1;
    for (let i = 0; i < 10; i++) {
      ctx.beginPath();
      ctx.moveTo(0, (height / 10) * i);
      ctx.lineTo(width, (height / 10) * i);
      ctx.stroke();
    }

    // Draw mock candles
    const candleWidth = 10;
    const spacing = 5;
    const count = Math.floor(width / (candleWidth + spacing));
    
    for (let i = 0; i < count; i++) {
      const isUp = Math.random() > 0.4;
      const candleHeight = 20 + Math.random() * 60;
      const x = i * (candleWidth + spacing);
      const y = (height / 2) - (candleHeight / 2) + (Math.random() - 0.5) * 40;

      ctx.fillStyle = isUp ? '#00c853' : '#ff1744';
      ctx.fillRect(x, y, candleWidth, candleHeight);
      
      // Wicks
      ctx.strokeStyle = isUp ? '#00c853' : '#ff1744';
      ctx.beginPath();
      ctx.moveTo(x + candleWidth / 2, y - 10);
      ctx.lineTo(x + candleWidth / 2, y + candleHeight + 10);
      ctx.stroke();
    }

    // Current price line
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = '#ffd700';
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

  }, [prices]);

  return (
    <div className="bg-surface rounded-xl border border-surface2 overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-surface2 flex justify-between items-center bg-black/20">
        <div className="flex items-center space-x-4">
          <select 
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="bg-surface2 text-white font-bold px-3 py-1 rounded border border-white/10 outline-hidden"
          >
            {INITIAL_INSTRUMENTS.map(i => <option key={i.symbol} value={i.symbol}>{i.symbol}</option>)}
          </select>
          <div className="flex space-x-2">
            {['M1', 'M5', 'M15', 'H1', 'D1'].map(tf => (
              <button key={tf} className={`text-[10px] font-bold px-2 py-1 rounded ${tf === 'H1' ? 'bg-gold text-black' : 'text-muted hover:bg-white/5'}`}>{tf}</button>
            ))}
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-xs font-mono text-white">H: 1.0892</div>
          <div className="text-xs font-mono text-white">L: 1.0854</div>
          <div className="text-xs font-mono text-green">+$0.0024</div>
        </div>
      </div>
      <div className="flex-grow relative bg-black/40">
        <canvas ref={canvasRef} width={800} height={400} className="w-full h-full" />
      </div>
    </div>
  );
};

const OrderPanel = () => {
  return (
    <div className="w-80 bg-dark border-l border-surface2 p-6 flex flex-col overflow-y-auto">
      <h3 className="text-lg font-bold text-white mb-6">New Order</h3>
      
      <div className="space-y-6 flex-grow">
        <div className="space-y-2">
          <label className="text-[10px] text-muted uppercase font-bold">Instrument</label>
          <div className="bg-surface p-3 rounded-lg border border-surface2 text-white font-bold flex justify-between items-center">
            EUR/USD <ChevronDown size={16} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="bg-green/10 border border-green/30 p-4 rounded-xl text-center group hover:bg-green/20 transition-all">
            <div className="text-[10px] text-green font-bold uppercase mb-1">Buy</div>
            <div className="text-xl font-mono text-white font-bold">1.0878</div>
          </button>
          <button className="bg-red/10 border border-red/30 p-4 rounded-xl text-center group hover:bg-red/20 transition-all">
            <div className="text-[10px] text-red font-bold uppercase mb-1">Sell</div>
            <div className="text-xl font-mono text-white font-bold">1.0876</div>
          </button>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] text-muted uppercase font-bold">Lot Size</label>
          <div className="flex items-center space-x-2">
            <button className="w-10 h-10 bg-surface2 rounded-lg flex items-center justify-center text-white">-</button>
            <input type="text" className="flex-grow bg-black border border-surface2 rounded-lg p-3 text-center text-white font-mono" defaultValue="0.10" />
            <button className="w-10 h-10 bg-surface2 rounded-lg flex items-center justify-center text-white">+</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] text-muted uppercase font-bold">Stop Loss</label>
            <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white font-mono text-sm" placeholder="0.0000" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] text-muted uppercase font-bold">Take Profit</label>
            <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white font-mono text-sm" placeholder="0.0000" />
          </div>
        </div>

        <div className="pt-6 border-t border-surface2 space-y-3">
          <div className="flex justify-between text-xs">
            <span className="text-muted">Required Margin</span>
            <span className="text-white font-bold">$200.00</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted">Pip Value</span>
            <span className="text-white font-bold">$1.00</span>
          </div>
        </div>
      </div>

      <button className="btn-gold w-full mt-8">PLACE ORDER</button>
    </div>
  );
};

const PositionsTable = () => {
  return (
    <div className="bg-surface rounded-xl border border-surface2 overflow-hidden">
      <div className="p-4 border-b border-surface2 bg-black/20 flex justify-between items-center">
        <h4 className="text-xs font-bold text-white uppercase tracking-widest">Open Positions</h4>
        <button className="text-[10px] text-red font-bold hover:underline">Close All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-muted border-b border-surface2">
              <th className="px-4 py-3">Symbol</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Lots</th>
              <th className="px-4 py-3">Open Price</th>
              <th className="px-4 py-3">Current</th>
              <th className="px-4 py-3">P&L</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {[
              { sym: 'EUR/USD', type: 'BUY', lots: 0.1, open: 1.0854, curr: 1.0876, pnl: 22.00 },
              { sym: 'XAU/USD', type: 'BUY', lots: 0.5, open: 2030.10, curr: 2034.50, pnl: 220.00 },
              { sym: 'BTC/USD', type: 'SELL', lots: 0.01, open: 67500, curr: 67420, pnl: 8.00 },
            ].map((p, i) => (
              <tr key={i} className="border-b border-surface2 hover:bg-white/5">
                <td className="px-4 py-4 text-white font-bold">{p.sym}</td>
                <td className="px-4 py-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${p.type === 'BUY' ? 'bg-green/20 text-green' : 'bg-red/20 text-red'}`}>{p.type}</span>
                </td>
                <td className="px-4 py-4 text-white">{p.lots}</td>
                <td className="px-4 py-4 text-muted font-mono">{p.open}</td>
                <td className="px-4 py-4 text-white font-mono">{p.curr}</td>
                <td className={`px-4 py-4 font-mono font-bold ${p.pnl >= 0 ? 'text-green' : 'text-red'}`}>
                  ${p.pnl.toFixed(2)}
                </td>
                <td className="px-4 py-4">
                  <button className="text-muted hover:text-white">✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-black">
      <Sidebar />
      <div className="flex-grow flex flex-col">
        <Header />
        <div className="flex-grow flex overflow-hidden">
          <div className="flex-grow p-6 space-y-6 flex flex-col overflow-y-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 h-[500px]">
                <TradingChart />
              </div>
              <div className="space-y-6">
                <div className="bg-surface rounded-xl border border-surface2 p-6">
                  <h4 className="text-xs font-bold text-white uppercase mb-4">Market Watch</h4>
                  <div className="space-y-4">
                    {INITIAL_INSTRUMENTS.slice(0, 5).map(inst => (
                      <div key={inst.symbol} className="flex justify-between items-center">
                        <span className="text-sm text-white font-bold">{inst.symbol}</span>
                        <div className="flex space-x-4 font-mono text-xs">
                          <span className="text-green">{formatPrice(inst.basePrice, inst.decimals)}</span>
                          <span className="text-red">{formatPrice(inst.basePrice + 0.0002, inst.decimals)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-linear-to-br from-gold/20 to-orange/20 border border-gold/30 rounded-xl p-6">
                  <h4 className="text-xs font-bold text-gold uppercase mb-2">Trading Signal</h4>
                  <div className="text-white font-bold mb-1">EUR/USD BUY @ 1.0876</div>
                  <div className="text-xs text-muted">SL: 1.0840 | TP: 1.0940</div>
                  <button className="mt-4 w-full py-2 bg-gold text-black text-xs font-bold rounded">COPY SIGNAL</button>
                </div>
              </div>
            </div>
            <PositionsTable />
          </div>
          <OrderPanel />
        </div>
      </div>
    </div>
  );
};
