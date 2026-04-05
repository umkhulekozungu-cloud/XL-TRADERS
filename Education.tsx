import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, PlayCircle, BookOpen, Users, CheckCircle2, Star, ArrowRight } from 'lucide-react';

export const Education = () => {
  const courses = [
    {
      title: 'Forex Basics',
      level: 'Beginner',
      lessons: 10,
      price: 'FREE',
      desc: 'Master the fundamentals of currency trading, from pips and lots to reading charts.',
      features: ['What is Forex?', 'How MT4/MT5 works', 'Reading Candlesticks', 'Basic Indicators'],
      color: 'blue'
    },
    {
      title: 'Advanced Trading',
      level: 'Intermediate',
      lessons: 25,
      price: '$55',
      desc: 'Deep dive into technical analysis, risk management, and building your own trading strategy.',
      features: ['Fibonacci Retracements', 'Elliott Wave Theory', 'Risk Management', 'EA Creation Basics'],
      color: 'gold',
      popular: true
    },
    {
      title: 'VIP Mentorship',
      level: 'Professional',
      lessons: '8 Live Sessions',
      price: '$299',
      desc: 'One-on-one sessions with our master traders to refine your plan and trade live.',
      features: ['Personal Trading Plan', 'Live Trade Analysis', 'Ongoing Support', 'Direct Access to Mentors'],
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-black text-white mb-6 uppercase">XL Academy</h1>
          <p className="text-muted max-w-2xl mx-auto">Learn to trade like a professional with our comprehensive educational resources and mentorship programs.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {courses.map((c, i) => (
            <div key={i} className={`bg-surface border-2 rounded-3xl p-8 relative flex flex-col ${c.color === 'gold' ? 'border-gold scale-105 shadow-2xl shadow-gold/10' : 'border-surface2'}`}>
              {c.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black text-[10px] font-black px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <div className="flex justify-between items-start mb-8">
                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${c.color === 'gold' ? 'bg-gold text-black' : 'bg-surface2 text-white'}`}>
                  {c.level}
                </div>
                <div className="text-2xl font-black text-white">{c.price}</div>
              </div>
              <h3 className="text-2xl font-black text-white mb-4">{c.title}</h3>
              <p className="text-sm text-muted mb-8 leading-relaxed">{c.desc}</p>
              
              <div className="space-y-4 mb-10 flex-grow">
                <div className="flex items-center text-xs text-white font-bold">
                  <PlayCircle size={16} className="text-gold mr-3" /> {c.lessons} Lessons
                </div>
                {c.features.map((f, j) => (
                  <div key={j} className="flex items-center text-xs text-muted">
                    <CheckCircle2 size={14} className="text-green mr-3" /> {f}
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-xl font-bold transition-all hover:opacity-90 ${c.color === 'gold' ? 'bg-gold text-black' : 'bg-surface2 text-white'}`}>
                {c.price === 'FREE' ? 'START LEARNING' : 'ENROLL NOW'}
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: BookOpen, title: 'Trading Glossary', desc: '50+ essential trading terms explained.' },
            { icon: GraduationCap, title: 'Webinars', desc: 'Weekly live market analysis sessions.' },
            { icon: Users, title: 'Community', desc: 'Join our Discord for daily trade ideas.' },
            { icon: Star, title: 'Certification', desc: 'Get a certificate upon course completion.' },
          ].map((item, i) => (
            <div key={i} className="trading-card text-center">
              <div className="text-gold mx-auto mb-6"><item.icon size={40} /></div>
              <h4 className="text-white font-bold mb-2">{item.title}</h4>
              <p className="text-xs text-muted">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 bg-linear-to-br from-surface to-black border border-surface2 rounded-3xl p-12 flex flex-col lg:flex-row items-center justify-between">
          <div className="max-w-xl mb-8 lg:mb-0">
            <h3 className="text-3xl font-black text-white mb-4">START YOUR JOURNEY TODAY</h3>
            <p className="text-muted leading-relaxed">Not sure where to start? Our free "Forex Basics" course is the perfect first step for any aspiring trader. No credit card required.</p>
          </div>
          <button className="btn-gold px-12 py-4 text-xl flex items-center">
            START FREE COURSE <ArrowRight size={24} className="ml-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
