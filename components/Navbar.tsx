
import React, { useState, useEffect } from 'react';
import { Mountain, Menu, X, Flame, Compass } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-forest py-4 shadow-xl' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white">
        <a href="#" className="flex items-center gap-4 group">
          <div className="p-2 bg-cedar rounded-full shadow-lg group-hover:scale-110 transition-transform duration-500">
            <Mountain size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-3xl font-bold tracking-tight leading-none">CLEARWATER</span>
            <span className="text-[8px] font-bold tracking-[0.4em] uppercase text-cedar">Lodge // Delta Junction</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em]">
          <a href="#heritage" className="hover:text-cedar transition-colors">The Heritage</a>
          <a href="#menu" className="hover:text-cedar transition-colors">The Grill</a>
          <a href="#location" className="hover:text-cedar transition-colors">Find Us</a>
          <a href="tel:9078955152" className="bg-cedar text-white px-8 py-3 rounded hover:bg-white hover:text-forest transition-all shadow-md flex items-center gap-2">
            Visit Us <Flame size={14} className="hearth-flicker" />
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-forest z-[90] transition-transform duration-500 md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-10 text-4xl font-serif uppercase text-white">
          <a href="#heritage" onClick={() => setIsOpen(false)}>The Heritage</a>
          <a href="#menu" onClick={() => setIsOpen(false)}>The Grill</a>
          <a href="#location" onClick={() => setIsOpen(false)}>Find Us</a>
          <a href="tel:9078955152" className="text-cedar font-sans font-bold text-lg uppercase tracking-widest pt-10">(907) 895-5152</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
