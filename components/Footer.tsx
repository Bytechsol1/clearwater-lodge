
import React from 'react';
import { Mountain, Instagram, Facebook, ArrowUp, Flame } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-forest text-white py-32 px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-4 gap-24 mb-24 border-b border-white/5 pb-24">
          
          <div className="col-span-2 space-y-10">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-cedar rounded-full shadow-lg">
                <Mountain size={32} className="text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-5xl font-bold tracking-tight uppercase leading-none">CLEARWATER</span>
                <span className="text-[10px] uppercase tracking-[0.5em] text-cedar font-bold">Delta Junction // Since 1954</span>
              </div>
            </div>
            <p className="text-slate-400 font-light text-xl leading-relaxed max-w-lg italic">
              "70 years of fire, food, and family. The legendary Delta Junction stop that feels like home from the first bite."
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cedar transition-all">
                <Instagram size={22} />
              </a>
              <a href="#" className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-cedar transition-all">
                <Facebook size={22} />
              </a>
            </div>
          </div>

          <div className="space-y-10">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.5em] text-cedar">Lodge Directory</h4>
            <ul className="space-y-6 text-slate-500 text-[11px] font-bold uppercase tracking-[0.3em]">
              <li><a href="#heritage" className="hover:text-white transition-colors">&gt;&gt; Our Heritage</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">&gt;&gt; The Grill Menu</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">&gt;&gt; The Junction</a></li>
              <li><a href="#oracle" className="hover:text-white transition-colors">&gt;&gt; Lodge Keeper AI</a></li>
            </ul>
          </div>

          <div className="flex flex-col justify-end items-end">
            <button 
              onClick={scrollToTop}
              className="w-24 h-24 bg-cedar text-white rounded-full flex flex-col items-center justify-center gap-1 hover:bg-white hover:text-forest transition-all shadow-2xl group"
            >
              <ArrowUp size={30} className="group-hover:-translate-y-2 transition-transform" />
              <span className="text-[9px] font-black uppercase tracking-widest">Top</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] font-bold uppercase tracking-[0.6em] text-slate-600">
          <p>© 1954-2024 CLEARWATER LODGE // DELTA JUNCTION // 7028 REMINGTON RD</p>
          <div className="flex gap-10 items-center">
             <Flame size={18} className="text-cedar hearth-flicker" />
             <span>STAYING WILD SINCE '54</span>
          </div>
        </div>
      </div>
      
      <div className="absolute -bottom-24 -left-10 text-white/[0.01] text-[40vw] font-serif font-black pointer-events-none select-none uppercase leading-none italic">
        ALASKA
      </div>
    </footer>
  );
};

export default Footer;
