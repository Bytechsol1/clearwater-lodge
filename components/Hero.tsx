
import React from 'react';
import { ChevronRight, Flame, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center pt-20 overflow-hidden bg-forest">
      <div className="absolute inset-0 z-0 opacity-50">
        <img 
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop" 
          alt="Alaskan Sunset" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest via-transparent to-forest/60"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl space-y-12">
        <div className="inline-flex items-center gap-3 bg-cedar/20 backdrop-blur-md border border-cedar/30 px-6 py-2 rounded-full text-cedar text-[10px] font-bold uppercase tracking-[0.5em]">
          <Flame size={14} className="hearth-flicker" /> Est. 1954 // Delta Junction, AK
        </div>
        
        <h1 className="text-7xl md:text-[11rem] font-serif font-bold text-white leading-[0.8] tracking-tighter uppercase">
          HEARTH <br/><span className="text-cedar italic">OF THE DELTA.</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-slate-200 max-w-2xl mx-auto font-light leading-relaxed">
          American Grill. Bar & Tavern. Family-Style Comfort. <br/>
          Experience 70 years of hospitality at the junction of the wild.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
          <a href="#menu" className="w-full sm:w-auto bg-cedar text-white px-14 py-5 rounded font-black uppercase text-xs tracking-widest hover:bg-white hover:text-forest transition-all shadow-2xl flex items-center justify-center gap-3">
            Explore Grill <ChevronRight size={16} />
          </a>
          <a href="#oracle" className="w-full sm:w-auto border-2 border-white/30 text-white px-14 py-5 rounded font-black uppercase text-xs tracking-widest hover:bg-cedar hover:border-cedar transition-all flex items-center justify-center gap-3">
            The Lodge Keeper <Flame size={16} />
          </a>
        </div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:flex flex-col gap-1 text-white/20 text-[9px] font-bold uppercase tracking-[0.6em]">
        <span>64.0378° N</span>
        <span>145.7322° W</span>
      </div>
    </div>
  );
};

export default Hero;
