"use client";

import { useState } from 'react';
import { 
  ShieldCheck, 
  TrendingUp, 
  TrendingDown, 
  Calculator, 
  Globe, 
  Zap, 
  BarChart3, 
  Newspaper,
  UserCircle
} from 'lucide-react';

// --- TRANSLATIONS DICTIONARY ---
const translations: any = {
  en: {
    title: "SAFETRADE",
    subtitle: "INSTITUTIONAL",
    risk_manager: "Institutional Risk Manager",
    balance: "Account Balance",
    risk: "Risk per Trade",
    target: "Daily Target",
    max_loss: "Max Loss per Trade",
    profit_target: "Target Profit per Day",
    live_signals: "Bank Sentiment Signals",
    scanning: "Analyzing Smart Money...",
    confidence: "Confidence",
    entry: "Entry",
    news: "Economic Calendar",
    sentiment: "Bank Sentiment",
    buy: "BUY",
    sell: "SELL",
    wait: "WAIT",
    bullish: "Bullish",
    bearish: "Bearish",
    neutral: "Neutral"
  },
  ru: {
    title: "SAFETRADE",
    subtitle: "ИНСТИТУЦИОНАЛЬНЫЙ",
    risk_manager: "Институциональный Риск-Менеджер",
    balance: "Баланс счета",
    risk: "Риск на сделку",
    target: "Дневная цель",
    max_loss: "Макс. убыток в сделке",
    profit_target: "Целевая прибыль в день",
    live_signals: "Сигналы банковского сентимента",
    scanning: "Анализ 'Умных Денег'...",
    confidence: "Уверенность",
    entry: "Вход",
    news: "Экономический календарь",
    sentiment: "Сентимент банков",
    buy: "ПОКУПКА",
    sell: "ПРОДАЖА",
    wait: "ОЖИДАНИЕ",
    bullish: "Бычий",
    bearish: "Медвежий",
    neutral: "Нейтральный"
  },
  fr: {
    title: "SAFETRADE",
    subtitle: "INSTITUTIONNEL",
    risk_manager: "Gestionnaire de Risques",
    balance: "Solde du compte",
    risk: "Risque par transaction",
    target: "Objectif quotidien",
    max_loss: "Perte max par transaction",
    profit_target: "Objectif de profit",
    live_signals: "Signaux Sentiment Bancaire",
    scanning: "Analyse Smart Money...",
    confidence: "Confiance",
    entry: "Entrée",
    news: "Calendrier Économique",
    sentiment: "Sentiment des Banques",
    buy: "ACHAT",
    sell: "VENTE",
    wait: "ATTENTE",
    bullish: "Haussier",
    bearish: "Baissier",
    neutral: "Neutre"
  },
  de: {
    title: "SAFETRADE",
    subtitle: "INSTITUTIONELL",
    risk_manager: "Risikomanager",
    balance: "Kontostand",
    risk: "Risiko pro Trade",
    target: "Tagesziel",
    max_loss: "Max. Verlust pro Trade",
    profit_target: "Tagesgewinnziel",
    live_signals: "Banken-Sentiment-Signale",
    scanning: "Analyse von Smart Money...",
    confidence: "Vertrauen",
    entry: "Einstieg",
    news: "Wirtschaftskalender",
    sentiment: "Banken-Stimmung",
    buy: "KAUFEN",
    sell: "VERKAUFEN",
    wait: "WARTEN",
    bullish: "Bullish",
    bearish: "Bearish",
    neutral: "Neutral"
  },
  nl: {
    title: "SAFETRADE",
    subtitle: "INSTITUTIONEEL",
    risk_manager: "Risicobeheerder",
    balance: "Accountsaldo",
    risk: "Risico per Trade",
    target: "Dagelijks Doel",
    max_loss: "Max Verlies per Trade",
    profit_target: "Winstdoel per Dag",
    live_signals: "Bank Sentiment Signalen",
    scanning: "Smart Money Analyseren...",
    confidence: "Vertrouwen",
    entry: "Instap",
    news: "Economische Kalender",
    sentiment: "Bank Sentiment",
    buy: "KOPEN",
    sell: "VERKOPEN",
    wait: "WACHTEN",
    bullish: "Bullish",
    bearish: "Bearish",
    neutral: "Neutraal"
  }
};

export default function SafeTradeApp() {
  const [lang, setLang] = useState('en');
  const [balance, setBalance] = useState(1000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [targetPercent, setTargetPercent] = useState(1);
  
  const t = translations[lang];

  // Calculations
  const riskAmount = (balance * riskPercent) / 100;
  const targetAmount = (balance * targetPercent) / 100;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 p-8 font-sans selection:bg-indigo-500/30">
      
      {/* HEADER */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-indigo-500 to-blue-700 p-3 rounded-2xl shadow-lg shadow-indigo-500/20">
            <ShieldCheck size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter leading-none">{t.title}</h1>
            <p className="text-xs font-bold text-indigo-400 tracking-[0.3em] uppercase mt-1">{t.subtitle}</p>
          </div>
        </div>

        {/* Language Navigator */}
        <div className="flex bg-slate-900/50 p-1 rounded-2xl border border-slate-800 backdrop-blur-md">
          {['en', 'ru', 'fr', 'de', 'nl'].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${lang === l ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:text-slate-300'}`}
            >
              {l}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-slate-900 px-6 py-3 rounded-2xl border border-slate-800 shadow-xl">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.balance}</p>
            <p className="text-2xl font-mono font-black text-indigo-100">${balance.toLocaleString()}</p>
          </div>
          <button className="bg-slate-900 p-3 rounded-2xl border border-slate-800 text-slate-400 hover:text-white transition-colors">
            <UserCircle size={24} />
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Risk & Portfolio */}
        <div className="lg:col-span-4 space-y-8">
          <section className="bg-slate-900/40 p-8 rounded-[2rem] border border-slate-800 backdrop-blur-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Calculator size={120} />
            </div>
            
            <div className="flex items-center gap-3 mb-8 text-indigo-400">
              <Calculator size={20} />
              <h2 className="font-bold uppercase tracking-[0.2em] text-xs">{t.risk_manager}</h2>
            </div>
            
            <div className="space-y-8">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">{t.balance} ($)</label>
                <input 
                  type="number" 
                  value={balance} 
                  onChange={(e) => setBalance(Number(e.target.value))}
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all text-2xl font-mono font-bold"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">{t.risk} (%)</label>
                  <input 
                    type="number" 
                    value={riskPercent} 
                    onChange={(e) => setRiskPercent(Number(e.target.value))}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all text-xl font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">{t.target} (%)</label>
                  <input 
                    type="number" 
                    value={targetPercent} 
                    onChange={(e) => setTargetPercent(Number(e.target.value))}
                    className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-4 outline-none focus:border-indigo-500 transition-all text-xl font-mono font-bold"
                  />
                </div>
              </div>

              <div className="pt-8 border-t border-slate-800/50 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400 font-medium">{t.max_loss}</span>
                  <span className="text-lg text-rose-500 font-mono font-black">-${riskAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400 font-medium">{t.profit_target}</span>
                  <span className="text-lg text-emerald-400 font-mono font-black">+${targetAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Economic Calendar Placeholder */}
          <section className="bg-slate-900/40 p-8 rounded-[2rem] border border-slate-800">
            <div className="flex items-center gap-3 mb-6 text-slate-400">
              <Newspaper size={18} />
              <h2 className="font-bold uppercase tracking-[0.2em] text-xs">{t.news}</h2>
            </div>
            <div className="space-y-4">
              <NewsItem time="14:30" event="Non-Farm Payrolls (USD)" impact="HIGH" />
              <NewsItem time="15:45" event="ECB Interest Rate Decision" impact="HIGH" />
              <NewsItem time="18:00" event="Fed Chair Powell Speaks" impact="MED" />
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Market Intelligence */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-emerald-400">
              <Zap size={20} />
              <h2 className="font-bold uppercase tracking-[0.2em] text-xs">{t.live_signals}</h2>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              {t.scanning}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SignalCard 
              pair="BTC/USDT" 
              type={t.buy} 
              confidence={94} 
              sentiment={t.bullish}
              entry="64,230" sl="63,800" tp="65,100" 
              bank="J.P. Morgan Accumulating"
              lang={t}
            />
            <SignalCard 
              pair="EUR/USD" 
              type={t.sell} 
              confidence={82} 
              sentiment={t.bearish}
              entry="1.0842" sl="1.0865" tp="1.0810" 
              bank="HSBC Sell Pressure"
              lang={t}
            />
            <SignalCard 
              pair="GOLD" 
              type={t.buy} 
              confidence={76} 
              sentiment={t.bullish}
              entry="2,342.10" sl="2,330.00" tp="2,365.00" 
              bank="Safe Haven Demand"
              lang={t}
            />
            <SignalCard 
              pair="ETH/USDT" 
              type={t.wait} 
              confidence={15} 
              sentiment={t.neutral}
              entry="--" sl="--" tp="--" 
              bank="Market Uncertainty"
              lang={t}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function NewsItem({ time, event, impact }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-950/30 rounded-2xl border border-slate-800/50">
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs text-indigo-400">{time}</span>
        <span className="text-xs font-bold text-slate-300">{event}</span>
      </div>
      <span className={`text-[10px] px-2 py-1 rounded-md font-black ${impact === 'HIGH' ? 'bg-rose-500/20 text-rose-500' : 'bg-orange-500/20 text-orange-500'}`}>
        {impact}
      </span>
    </div>
  );
}

function SignalCard({ pair, type, confidence, sentiment, entry, sl, tp, bank, lang }: any) {
  const isBuy = type === lang.buy;
  const isWait = type === lang.wait;
  
  return (
    <div className={`p-8 rounded-[2.5rem] border ${isWait ? 'bg-slate-900/30 border-slate-800/50 opacity-50' : 'bg-slate-900/60 border-slate-800 hover:border-indigo-500/50'} transition-all cursor-pointer group relative overflow-hidden`}>
      {!isWait && (
        <div className={`absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 rounded-full blur-3xl opacity-10 transition-colors ${isBuy ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
      )}
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{pair}</p>
          <div className="flex items-center gap-3">
            <h3 className={`text-3xl font-black tracking-tighter ${isBuy ? 'text-emerald-400' : isWait ? 'text-slate-400' : 'text-rose-500'}`}>{type}</h3>
            {!isWait && (isBuy ? <TrendingUp size={24} className="text-emerald-400" /> : <TrendingDown size={24} className="text-rose-500" />)}
          </div>
        </div>
        {!isWait && (
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">{lang.confidence}</p>
            <p className="text-xl font-black text-indigo-400 leading-none">{confidence}%</p>
          </div>
        )}
      </div>

      {!isWait ? (
        <>
          <div className="flex items-center gap-2 mb-6 p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
            <BarChart3 size={14} className="text-indigo-400" />
            <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider">{lang.sentiment}: <span className="font-black underline">{sentiment}</span></span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-950/80 p-3 rounded-2xl text-center border border-slate-800">
              <p className="text-[9px] text-slate-600 font-bold uppercase mb-1">{lang.entry}</p>
              <p className="text-sm font-mono font-bold">{entry}</p>
            </div>
            <div className="bg-slate-950/80 p-3 rounded-2xl text-center border border-slate-800">
              <p className="text-[9px] text-slate-600 font-bold uppercase mb-1">SL</p>
              <p className="text-sm font-mono font-bold text-rose-500">{sl}</p>
            </div>
            <div className="bg-slate-950/80 p-3 rounded-2xl text-center border border-slate-800">
              <p className="text-[9px] text-slate-600 font-bold uppercase mb-1">TP</p>
              <p className="text-sm font-mono font-bold text-emerald-400">{tp}</p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
            <ShieldCheck size={12} className="text-slate-400" />
            <p className="text-[10px] text-slate-400 italic font-medium">{bank}</p>
          </div>
        </>
      ) : (
        <div className="h-24 flex items-center justify-center border-2 border-dashed border-slate-800 rounded-3xl mt-4">
          <p className="text-xs font-bold text-slate-700 uppercase tracking-[0.2em]">Analyzing Whales...</p>
        </div>
      )}
    </div>
  );
}
