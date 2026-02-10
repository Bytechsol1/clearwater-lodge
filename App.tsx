
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import LodgeKeeper from './components/LodgeKeeper';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen pattern-topo">
      <Navbar />
      <main>
        <Hero />
        
        {/* The Heritage Section */}
        <section className="py-24 px-6 bg-white" id="heritage">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2 space-y-8">
              <span className="text-cedar font-bold tracking-[0.4em] uppercase text-xs">A Delta Junction Landmark</span>
              <h2 className="text-5xl md:text-8xl font-serif text-forest leading-none">
                SEVENTY <br/><span className="text-cedar italic">YEARS OF WILD.</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-xl font-light">
                Since 1954, Clearwater Lodge has stood as the gathering place for locals and travelers alike. Nestled on Remington Road, we offer more than just a meal—we provide the warmth of a community hearth and the legacy of the true Alaskan spirit.
              </p>
              <div className="flex gap-12 pt-4">
                <div className="border-l-4 border-forest pl-6">
                  <h4 className="text-4xl font-serif text-forest">70</h4>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Years of Heritage</p>
                </div>
                <div className="border-l-4 border-cedar pl-6">
                  <h4 className="text-4xl font-serif text-cedar">4:00</h4>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">The Hearth Opens</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
              <div className="absolute -inset-10 bg-forest/5 blur-3xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1510797215324-95aa89f43c33?q=80&w=2070&auto=format&fit=crop" 
                alt="Rustic Alaskan Lodge Interior" 
                className="rounded-2xl shadow-2xl relative z-10 border-8 border-white hover:rotate-1 transition-all duration-700"
              />
            </div>
          </div>
        </section>

        <MenuSection />
        <LodgeKeeper />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
