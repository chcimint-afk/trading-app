"use client";

import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Calculator, ShieldCheck, Zap } from 'lucide-react';

export default function TradingApp() {
  const [balance, setBalance] = useState(1000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [targetPercent, setTargetPercent] = useState(1);
  
  // Рассчитываем значения
  const riskAmount = (balance * riskPercent) / 100;
  const targetAmount = (balance * targetPercent) / 100;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <ShieldCheck size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter">SAFETRADE <span className="text-indigo-500">ANALYTICS</span></h1>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-900 px-4 py-2 rounded-xl border border-slate-800">
            <p className="text-xs text-slate-500 font-bold uppercase">Balance</p>
            <p className="text-xl font-mono">${balance.toLocaleString()}</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Risk Calculator Section */}
        <section className="bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-2xl">
          <div className="flex items-center gap-2 mb-6 text-indigo-400">
            <Calculator size={20} />
            <h2 className="font-bold uppercase tracking-widest text-sm">Risk Manager</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Account Balance ($)</label>
              <input 
                type="number" 
                value={balance} 
                onChange={(e) => setBalance(Number(e.target.value))}
                className="w-full bg-slate-800 border-2 border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-all text-xl font-mono"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Risk per Trade (%)</label>
                <input 
                  type="number" 
                  value={riskPercent} 
                  onChange={(e) => setRiskPercent(Number(e.target.value))}
                  className="w-full bg-slate-800 border-2 border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-all text-xl font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Daily Target (%)</label>
                <input 
                  type="number" 
                  value={targetPercent} 
                  onChange={(e) => setTargetPercent(Number(e.target.value))}
                  className="w-full bg-slate-800 border-2 border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 transition-all text-xl font-mono"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-3">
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
            <div className="text-xs text-slate-500 animate-pulse">Scanning market...</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SignalCard pair="BTC/USDT" type="BUY" confidence={85} entry="64,230" sl="63,800" tp="65,100" />
            <SignalCard pair="EUR/USD" type="SELL" confidence={72} entry="1.0842" sl="1.0865" tp="1.0810" />
            <SignalCard pair="ETH/USDT" type="BUY" confidence={64} entry="3,450" sl="3,400" tp="3,550" />
            <SignalCard pair="SOL/USDT" type="WAIT" confidence={10} entry="--" sl="--" tp="--" />
          </div>
        </section>
      </main>
    </div>
  );
}

function SignalCard({ pair, type, confidence, entry, sl, tp }: any) {
  const isBuy = type === "BUY";
  const isWait = type === "WAIT";
  
  return (
    <div className={`p-5 rounded-3xl border ${isWait ? 'bg-slate-900 border-slate-800 opacity-60' : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'} transition-all cursor-pointer group`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs font-bold text-slate-500 uppercase">{pair}</p>
          <div className="flex items-center gap-2">
            <h3 className={`text-xl font-black ${isBuy ? 'text-emerald-400' : isWait ? 'text-slate-400' : 'text-red-400'}`}>{type}</h3>
            {!isWait && (isBuy ? <TrendingUp size={16} className="text-emerald-400" /> : <TrendingDown size={16} className="text-red-400" />)}
          </div>
        </div>
        {!isWait && (
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-600 uppercase">Confidence</p>
            <p className="text-sm font-black text-indigo-400">{confidence}%</p>
          </div>
        )}
      </div>

      {!isWait && (
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-slate-950 p-2 rounded-xl text-center">
            <p className="text-[8px] text-slate-600 font-bold uppercase">Entry</p>
            <p className="text-xs font-mono">{entry}</p>
          </div>
          <div className="bg-slate-950 p-2 rounded-xl text-center">
            <p className="text-[8px] text-slate-600 font-bold uppercase">SL</p>
            <p className="text-xs font-mono text-red-500">{sl}</p>
          </div>
          <div className="bg-slate-950 p-2 rounded-xl text-center">
            <p className="text-[8px] text-slate-600 font-bold uppercase">TP</p>
            <p className="text-xs font-mono text-emerald-500">{tp}</p>
          </div>
        </div>
      )}
    </div>
  );
}
