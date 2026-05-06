"use client";

import { useState } from 'react';
import { TrendingUp, TrendingDown, Calculator, ShieldCheck, Zap, Globe, BookOpen, Mail, Phone, MapPin } from 'lucide-react';

export default function TradingApp() {
  const [balance, setBalance] = useState(1000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [targetPercent, setTargetPercent] = useState(1);
  const [language, setLanguage] = useState("EN");
  
  // Рассчитываем значения
  const riskAmount = (balance * riskPercent) / 100;
  const targetAmount = (balance * targetPercent) / 100;

  const languages = ["EN", "RU", "NL", "DE", "FR"];

  return (
    <div 
      className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans bg-cover bg-center bg-fixed relative"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1642543492481-44e81e39148c?q=80&w=2070&auto=format&fit=crop')" }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-0"></div>

      <div className="relative z-10">
        {/* HEADER */}
        <header className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-500/30">
              <ShieldCheck size={32} className="text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter">SAFETRADE <span className="text-indigo-500">ANALYTICS</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Language Navigator */}
            <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-700">
              <Globe size={16} className="text-slate-400" />
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-sm font-bold text-slate-200 outline-none cursor-pointer"
              >
                {languages.map(lang => (
                  <option key={lang} value={lang} className="bg-slate-900">{lang}</option>
                ))}
              </select>
            </div>

            {/* Balance */}
            <div className="bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-700">
              <p className="text-xs text-slate-400 font-bold uppercase">Balance</p>
              <p className="text-xl font-mono text-white">${balance.toLocaleString()}</p>
            </div>
          </div>
        </header>

        {/* MAIN DASHBOARD */}
        <main className="max-w-6xl mx-auto space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Risk Calculator Section */}
            <section className="bg-slate-900/70 backdrop-blur-lg p-6 rounded-3xl border border-slate-700 shadow-2xl">
              <div className="flex items-center gap-2 mb-6 text-indigo-400">
                <Calculator size={20} />
                <h2 className="font-bold uppercase tracking-widest text-sm">Risk Manager</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Account Balance ($)</label>
                  <input 
                    type="number" 
                    value={balance} 
                    onChange={(e) => setBalance(Number(e.target.value))}
                    className="w-full bg-slate-950/50 border-2 border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-all text-xl font-mono text-white"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Risk per Trade (%)</label>
                    <input 
                      type="number" 
                      value={riskPercent} 
                      onChange={(e) => setRiskPercent(Number(e.target.value))}
                      className="w-full bg-slate-950/50 border-2 border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-all text-xl font-mono text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Daily Target (%)</label>
                    <input 
                      type="number" 
                      value={targetPercent} 
                      onChange={(e) => setTargetPercent(Number(e.target.value))}
                      className="w-full bg-slate-950/50 border-2 border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-all text-xl font-mono text-white"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-700/50 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Max Loss per Trade:</span>
                    <span className="text-red-400 font-bold">-${riskAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Target Profit per Day:</span>
                    <span className="text-emerald-400 font-bold">+${targetAmount}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Signals Section */}
            <section className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Zap size={20} />
                  <h2 className="font-bold uppercase tracking-widest text-sm">Live Signals</h2>
                </div>
                <div className="text-xs text-slate-400 animate-pulse bg-slate-900/50 px-3 py-1 rounded-full border border-slate-700">Scanning market...</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SignalCard pair="BTC/USDT" type="BUY" confidence={85} entry="64,230" sl="63,800" tp="65,100" />
                <SignalCard pair="EUR/USD" type="SELL" confidence={72} entry="1.0842" sl="1.0865" tp="1.0810" />
                <SignalCard pair="ETH/USDT" type="BUY" confidence={64} entry="3,450" sl="3,400" tp="3,550" />
                <SignalCard pair="SOL/USDT" type="WAIT" confidence={10} entry="--" sl="--" tp="--" />
              </div>
            </section>
          </div>

          {/* COLLEGE SECTION */}
          <section className="bg-slate-900/70 backdrop-blur-lg p-8 rounded-3xl border border-slate-700 shadow-2xl mt-12">
            <div className="flex items-center gap-2 mb-8 text-indigo-400">
              <BookOpen size={24} />
              <h2 className="font-bold uppercase tracking-widest text-lg">SafeTrade College</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-all cursor-pointer group">
                <h3 className="text-white font-bold mb-2 group-hover:text-indigo-400 transition-colors">Risk Management 101</h3>
                <p className="text-sm text-slate-400">Learn why 1% risk is the secret to surviving the markets and protecting your capital.</p>
              </div>
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-all cursor-pointer group">
                <h3 className="text-white font-bold mb-2 group-hover:text-indigo-400 transition-colors">Smart Money Concepts</h3>
                <p className="text-sm text-slate-400">Discover how to track institutional order blocks and trade alongside the big banks.</p>
              </div>
              <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-700 hover:border-indigo-500 transition-all cursor-pointer group">
                <h3 className="text-white font-bold mb-2 group-hover:text-indigo-400 transition-colors">Psychology & Discipline</h3>
                <p className="text-sm text-slate-400">Master the "3-and-Out" rule to eliminate greed and maintain consistent profitability.</p>
              </div>
            </div>
          </section>

          {/* CONTACTS FOOTER */}
          <footer className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-slate-500 text-sm">
              &copy; 2026 SafeTrade Institutional. All rights reserved.
            </div>
            
            <div className="flex gap-6">
              <a href="#" className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors">
                <Mail size={16} />
                <span className="text-sm">support@safetrade.com</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors">
                <Phone size={16} />
                <span className="text-sm">+32 456 78 90 12</span>
              </a>
              <a href="#" className="flex items-center gap-2 text-slate-400 hover:text-indigo-400 transition-colors">
                <MapPin size={16} />
                <span className="text-sm">Brussels, Belgium</span>
              </a>
            </div>
          </footer>

        </main>
      </div>
    </div>
  );
}

function SignalCard({ pair, type, confidence, entry, sl, tp }: any) {
  const isBuy = type === "BUY";
  const isWait = type === "WAIT";
  
  return (
    <div className={`p-5 rounded-3xl border ${isWait ? 'bg-slate-950/80 border-slate-700 opacity-60' : 'bg-slate-900/60 border-slate-700 hover:border-indigo-500/50 shadow-lg'} transition-all cursor-pointer group backdrop-blur-sm`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase">{pair}</p>
          <div className="flex items-center gap-2">
            <h3 className={`text-xl font-black ${isBuy ? 'text-emerald-400' : isWait ? 'text-slate-400' : 'text-red-400'}`}>{type}</h3>
            {!isWait && (isBuy ? <TrendingUp size={16} className="text-emerald-400" /> : <TrendingDown size={16} className="text-red-400" />)}
          </div>
        </div>
        {!isWait && (
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Confidence</p>
            <p className="text-sm font-black text-indigo-400">{confidence}%</p>
          </div>
        )}
      </div>

      {!isWait && (
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-slate-950/80 p-2 rounded-xl text-center border border-slate-800/50">
            <p className="text-[8px] text-slate-500 font-bold uppercase">Entry</p>
            <p className="text-xs font-mono text-white">{entry}</p>
          </div>
          <div className="bg-slate-950/80 p-2 rounded-xl text-center border border-slate-800/50">
            <p className="text-[8px] text-slate-500 font-bold uppercase">SL</p>
            <p className="text-xs font-mono text-red-400">{sl}</p>
          </div>
          <div className="bg-slate-950/80 p-2 rounded-xl text-center border border-slate-800/50">
            <p className="text-[8px] text-slate-500 font-bold uppercase">TP</p>
            <p className="text-xs font-mono text-emerald-400">{tp}</p>
          </div>
        </div>
      )}
    </div>
  );
}
