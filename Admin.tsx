import React from 'react';
import { motion } from 'motion/react';
import { Settings, Users, Server, BarChart2, FileText, Shield, Lock, Save, RefreshCw, Trash2 } from 'lucide-react';

export const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [password, setPassword] = React.useState('');
  const [activeTab, setActiveTab] = React.useState('Settings');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'xltraders2025') {
      setIsLoggedIn(true);
    } else {
      alert('Incorrect Password');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-dark border border-surface2 p-10 rounded-3xl max-w-md w-full shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/10 rounded-full text-gold mb-6">
              <Lock size={32} />
            </div>
            <h1 className="text-3xl font-black text-white mb-2">ADMIN ACCESS</h1>
            <p className="text-muted text-sm">Please enter the administrator password to continue.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs text-muted font-bold uppercase">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black border border-surface2 rounded-lg p-4 text-white focus:border-gold outline-hidden text-center text-2xl tracking-widest"
                placeholder="••••••••"
              />
            </div>
            <button type="submit" className="btn-gold w-full py-4 text-lg">LOGIN TO PANEL</button>
          </form>
        </motion.div>
      </div>
    );
  }

  const tabs = [
    { name: 'Settings', icon: Settings },
    { name: 'Servers', icon: Server },
    { name: 'Leads', icon: Users },
    { name: 'Markets', icon: BarChart2 },
    { name: 'Signals', icon: FileText },
    { name: 'Security', icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-black flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-dark border-r border-surface2 flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-surface2">
          <div className="text-gold font-black text-xl tracking-tighter">XL ADMIN</div>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${activeTab === tab.name ? 'bg-gold text-black font-bold' : 'text-muted hover:bg-surface hover:text-white'}`}
            >
              <tab.icon size={20} />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-surface2">
          <button onClick={() => setIsLoggedIn(false)} className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-red hover:bg-red/10 transition-all">
            <Lock size={20} />
            <span>Lock Panel</span>
          </button>
        </div>
      </aside>

      {/* Admin Content */}
      <main className="flex-grow p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-black text-white uppercase">{activeTab} Manager</h2>
          <div className="flex space-x-4">
            <button className="flex items-center space-x-2 bg-surface2 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
              <RefreshCw size={18} /> <span>Refresh</span>
            </button>
            <button className="flex items-center space-x-2 bg-gold text-black px-6 py-2 rounded-lg font-bold hover:opacity-90 transition-all">
              <Save size={18} /> <span>Save Changes</span>
            </button>
          </div>
        </div>

        {activeTab === 'Settings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface border border-surface2 p-8 rounded-2xl space-y-6">
              <h3 className="text-xl font-bold text-white mb-4">General Information</h3>
              <div className="space-y-2">
                <label className="text-xs text-muted font-bold uppercase">Company Name</label>
                <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden" defaultValue="XL Traders" />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted font-bold uppercase">Tagline</label>
                <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden" defaultValue="Trade Everything. Trade Smarter." />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted font-bold uppercase">Support Email</label>
                <input type="email" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden" defaultValue="support@xltraders.com" />
              </div>
            </div>
            <div className="bg-surface border border-surface2 p-8 rounded-2xl space-y-6">
              <h3 className="text-xl font-bold text-white mb-4">Branding</h3>
              <div className="space-y-2">
                <label className="text-xs text-muted font-bold uppercase">Primary Accent Color</label>
                <div className="flex space-x-4">
                  <input type="color" className="h-12 w-24 bg-black border border-surface2 rounded-lg p-1" defaultValue="#ffd700" />
                  <input type="text" className="flex-grow bg-black border border-surface2 rounded-lg p-3 text-white font-mono" defaultValue="#ffd700" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted font-bold uppercase">Logo Upload</label>
                <div className="border-2 border-dashed border-surface2 rounded-xl p-6 text-center hover:border-gold transition-all cursor-pointer">
                  <span className="text-xs text-muted">Click to upload PNG/SVG</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Servers' && (
          <div className="space-y-8">
            <div className="bg-surface border border-surface2 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6">MetaTrader 4 Servers</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-muted font-bold uppercase">Live Server Address</label>
                  <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white font-mono" defaultValue="xltraders-live.mt4.com:443" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-muted font-bold uppercase">Demo Server Address</label>
                  <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white font-mono" defaultValue="xltraders-demo.mt4.com:443" />
                </div>
              </div>
            </div>
            <div className="bg-surface border border-surface2 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6">MetaTrader 5 Servers</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-muted font-bold uppercase">Live Server Address</label>
                  <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white font-mono" defaultValue="xltraders-live.mt5.com:443" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-muted font-bold uppercase">Demo Server Address</label>
                  <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white font-mono" defaultValue="xltraders-demo.mt5.com:443" />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Leads' && (
          <div className="bg-surface border border-surface2 rounded-2xl overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-black/40 border-b border-surface2">
                  <th className="px-6 py-4 text-xs font-bold text-muted uppercase">Name</th>
                  <th className="px-6 py-4 text-xs font-bold text-muted uppercase">Email</th>
                  <th className="px-6 py-4 text-xs font-bold text-muted uppercase">Country</th>
                  <th className="px-6 py-4 text-xs font-bold text-muted uppercase">Account</th>
                  <th className="px-6 py-4 text-xs font-bold text-muted uppercase">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-muted uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'John Doe', email: 'john@example.com', country: 'USA', acc: 'Pro', status: 'New' },
                  { name: 'Jane Smith', email: 'jane@example.com', country: 'UK', acc: 'Standard', status: 'Contacted' },
                  { name: 'Ahmed Khan', email: 'ahmed@example.com', country: 'UAE', acc: 'Islamic', status: 'Approved' },
                ].map((lead, i) => (
                  <tr key={i} className="border-b border-surface2 hover:bg-white/5">
                    <td className="px-6 py-4 text-white font-bold">{lead.name}</td>
                    <td className="px-6 py-4 text-muted">{lead.email}</td>
                    <td className="px-6 py-4 text-muted">{lead.country}</td>
                    <td className="px-6 py-4 text-gold font-bold">{lead.acc}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${lead.status === 'New' ? 'bg-blue/20 text-blue' : lead.status === 'Approved' ? 'bg-green/20 text-green' : 'bg-gold/20 text-gold'}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-muted hover:text-red transition-colors"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};
