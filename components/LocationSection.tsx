
import React from 'react';
import { MapPin, Navigation, Clock, Phone, Flame, Mountain } from 'lucide-react';

const LocationSection: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white" id="location">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-32 items-center">
        
        <div className="space-y-20">
          <div className="space-y-10">
            <span className="text-cedar font-bold tracking-[0.5em] uppercase text-xs">The Landmark Coordinates</span>
            <h2 className="text-6xl md:text-9xl font-serif text-forest leading-none uppercase">The <br/> <span className="text-cedar italic">Junction.</span></h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-forest uppercase tracking-widest text-[10px] font-bold">
                <MapPin size={20} className="text-cedar" /> Wilderness Address
              </div>
              <p className="font-serif text-4xl text-forest leading-tight uppercase">
                7028 Remington Rd <br/>
                Delta Junction, AK 99737
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4 text-forest uppercase tracking-widest text-[10px] font-bold">
                <Clock size={20} className="text-cedar" /> Hearth Hours
              </div>
              <div className="text-slate-600 font-bold space-y-3 uppercase tracking-[0.2em] text-[11px]">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span>Open Daily</span>
                  <span className="text-forest">4:00 pm - 11:00 pm</span>
                </div>
                <div className="text-xs italic text-cedar font-medium">Serving Delta Junction for 70 Years</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-8">
            <a href="https://www.google.com/maps/dir/?api=1&destination=7028+Remington+Rd+Delta+Junction+AK+99737" target="_blank" className="bg-forest text-white px-16 py-6 rounded shadow-2xl font-black uppercase text-xs tracking-[0.4em] hover:bg-cedar transition-all flex items-center justify-center gap-4">
              <Navigation size={20} /> Get Directions
            </a>
            <a href="tel:9078955152" className="border-4 border-cedar text-cedar px-16 py-6 rounded font-black uppercase text-xs tracking-[0.4em] hover:bg-cedar hover:text-white transition-all flex items-center justify-center gap-4">
              <Phone size={20} /> (907) 895-5152
            </a>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-10 bg-forest/10 blur-[100px] rounded-full"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-b-8 border-cedar">
            <img 
              src="https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-[750px] object-cover hover:scale-105 transition-all duration-1000" 
              alt="Wilderness View"
            />
            <div className="absolute bottom-12 left-12 right-12 p-12 bg-white/95 backdrop-blur-md shadow-2xl rounded border-l-8 border-forest">
               <div className="flex items-center gap-6 mb-6 text-forest">
                 <Mountain size={32} className="text-cedar" />
                 <h4 className="font-serif text-5xl font-bold italic uppercase">Remington Site.</h4>
               </div>
               <p className="text-slate-600 leading-relaxed text-lg font-light italic">
                 Operating at the heart of Delta Junction since 1954. We provide the comfort that explorers seek.
               </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
