
import React, { useState } from 'react';
import { Send, Sparkles, Terminal, Mountain, Flame } from 'lucide-react';
import { getLodgeRecommendation } from '../geminiService';

const LodgeKeeper: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    const result = await getLodgeRecommendation(input);
    setResponse(result || null);
    setLoading(false);
  };

  return (
    <section className="py-32 px-6 bg-forest" id="oracle">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-6">
          <div className="w-24 h-24 bg-cedar text-white rounded-full flex items-center justify-center mx-auto shadow-2xl border-2 border-white/20">
            <Flame size={40} className="hearth-flicker" />
          </div>
          <h2 className="text-5xl md:text-8xl font-serif text-white tracking-tighter uppercase leading-none">The Lodge <span className="text-cedar italic lowercase">Keeper.</span></h2>
          <p className="text-white/40 font-bold tracking-[0.4em] text-[10px] uppercase">Delta Lore & Dining Wisdom</p>
        </div>

        <div className="bg-white p-10 md:p-20 rounded shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Mountain size={400} strokeWidth={1} className="text-forest" />
          </div>

          <form onSubmit={handleAsk} className="relative z-10 mb-12">
            <div className="flex items-center gap-6 border-b-4 border-slate-200 py-8 focus-within:border-forest transition-all">
              <Sparkles size={28} className="text-cedar" />
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our history or tonight's grill..."
                className="w-full bg-transparent text-2xl md:text-4xl text-forest focus:outline-none placeholder:text-slate-300 font-serif italic tracking-tight"
              />
              <button 
                type="submit" 
                disabled={loading}
                className="w-20 h-20 bg-forest text-white rounded flex items-center justify-center hover:bg-cedar transition-all disabled:opacity-30 shadow-2xl"
              >
                <Send size={28} />
              </button>
            </div>
          </form>

          {loading ? (
            <div className="flex flex-col items-center gap-8 py-12">
              <div className="w-16 h-16 border-4 border-forest border-t-transparent rounded-full animate-spin"></div>
              <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-slate-400 animate-pulse">Checking the Lodge Logs...</p>
            </div>
          ) : response ? (
            <div className="relative z-10 animate-in fade-in slide-in-from-bottom-12 duration-1000">
               <div className="p-12 bg-forest text-white shadow-inner rounded border-l-8 border-cedar">
                  <Terminal className="text-cedar mb-6" size={32} />
                  <p className="text-2xl md:text-4xl font-serif italic tracking-wider leading-relaxed">
                    "{response}"
                  </p>
               </div>
               <button 
                onClick={() => {setResponse(null); setInput('');}} 
                className="mt-12 text-[10px] font-bold uppercase tracking-[0.6em] text-slate-400 hover:text-cedar transition-colors mx-auto block font-black"
               >
                 [ Sit Back Down by the Hearth ]
               </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
              {['1954 Origins', 'Tonight\'s Grill', 'Family Style', 'Remington Rd Lore'].map(hint => (
                <button 
                  key={hint}
                  onClick={() => setInput(hint)}
                  className="px-6 py-10 border border-slate-100 text-slate-400 rounded font-black uppercase tracking-widest text-[9px] hover:border-forest hover:text-forest transition-all text-center"
                >
                  {hint}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default LodgeKeeper;
