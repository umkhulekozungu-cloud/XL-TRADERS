import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, Globe, Shield, CheckCircle2, ArrowRight, ArrowLeft, Upload, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Register = () => {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: 'United States',
    accountType: 'Standard',
    platform: 'MT5',
    leverage: '1:500',
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8">Personal Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs text-muted font-bold uppercase">First Name</label>
                <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden" placeholder="John" />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-muted font-bold uppercase">Last Name</label>
                <input type="text" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden" placeholder="Doe" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-muted font-bold uppercase">Email Address</label>
              <input type="email" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-muted font-bold uppercase">Phone Number</label>
              <input type="tel" className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden" placeholder="+1 234 567 890" />
            </div>
            <div className="space-y-2">
              <label className="text-xs text-muted font-bold uppercase">Country</label>
              <select className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden">
                <option>United States</option>
                <option>United Kingdom</option>
                <option>South Africa</option>
                <option>Nigeria</option>
                <option>Australia</option>
              </select>
            </div>
            <button onClick={nextStep} className="btn-gold w-full flex items-center justify-center">
              NEXT STEP <ArrowRight size={18} className="ml-2" />
            </button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8">Account Configuration</h3>
            <div className="space-y-4">
              <label className="text-xs text-muted font-bold uppercase">Trading Platform</label>
              <div className="grid grid-cols-2 gap-4">
                {['MT4', 'MT5'].map(p => (
                  <button
                    key={p}
                    onClick={() => setFormData({ ...formData, platform: p })}
                    className={`p-4 rounded-xl border-2 transition-all text-center font-bold ${formData.platform === p ? 'border-gold bg-gold/10 text-gold' : 'border-surface2 bg-black text-muted'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-xs text-muted font-bold uppercase">Account Type</label>
              <div className="grid grid-cols-2 gap-4">
                {['Standard', 'Pro', 'VIP', 'Islamic'].map(t => (
                  <button
                    key={t}
                    onClick={() => setFormData({ ...formData, accountType: t })}
                    className={`p-4 rounded-xl border-2 transition-all text-center font-bold ${formData.accountType === t ? 'border-gold bg-gold/10 text-gold' : 'border-surface2 bg-black text-muted'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-muted font-bold uppercase">Leverage</label>
              <select className="w-full bg-black border border-surface2 rounded-lg p-3 text-white focus:border-gold outline-hidden">
                <option>1:50</option>
                <option>1:100</option>
                <option>1:200</option>
                <option>1:500</option>
              </select>
            </div>
            <div className="flex space-x-4">
              <button onClick={prevStep} className="btn-outline-gold flex-1">BACK</button>
              <button onClick={nextStep} className="btn-gold flex-1">NEXT</button>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-8">Identity Verification</h3>
            <p className="text-sm text-muted">Please upload a clear copy of your ID or Passport for KYC verification.</p>
            <div className="border-2 border-dashed border-surface2 rounded-2xl p-12 text-center hover:border-gold transition-all cursor-pointer">
              <Upload size={48} className="text-muted mx-auto mb-4" />
              <div className="text-white font-bold">Click to upload ID/Passport</div>
              <div className="text-xs text-muted mt-2">Supports JPG, PNG, PDF (Max 5MB)</div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center text-xs text-muted">
                <Shield size={14} className="text-green mr-2" /> Your documents are encrypted and stored securely.
              </div>
              <div className="flex items-center text-xs text-muted">
                <CheckCircle2 size={14} className="text-green mr-2" /> Verified accounts get faster withdrawals.
              </div>
            </div>
            <div className="flex space-x-4">
              <button onClick={prevStep} className="btn-outline-gold flex-1">BACK</button>
              <button onClick={nextStep} className="btn-gold flex-1">SUBMIT</button>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-8">
            <div className="w-20 h-20 bg-green/20 rounded-full flex items-center justify-center mx-auto text-green">
              <CheckCircle2 size={48} />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white mb-2">REGISTRATION COMPLETE!</h3>
              <p className="text-muted">Your XL Traders account has been created successfully.</p>
            </div>
            <div className="bg-surface p-6 rounded-xl border border-surface2 text-left space-y-4">
              <div className="text-xs text-muted uppercase font-bold">Your MT5 Credentials</div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Login ID:</span>
                <span className="text-white font-mono font-bold">88234561</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Server:</span>
                <span className="text-white font-mono font-bold">XLTraders-Live</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Password:</span>
                <span className="text-white font-mono font-bold">••••••••</span>
              </div>
            </div>
            <Link to="/dashboard" className="btn-gold w-full block">GO TO DASHBOARD</Link>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-xl mx-auto px-4">
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {[1, 2, 3, 4].map(s => (
              <div key={s} className={`w-1/4 h-2 rounded-full mx-1 transition-all ${step >= s ? 'bg-gold' : 'bg-surface2'}`} />
            ))}
          </div>
          <div className="text-center text-xs text-muted font-bold uppercase tracking-widest">
            Step {step} of 4: {['Personal', 'Account', 'Verify', 'Finish'][step - 1]}
          </div>
        </div>

        <div className="bg-dark border border-surface2 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-3xl -mr-16 -mt-16" />
          {renderStep()}
        </div>
      </div>
    </div>
  );
};
