
import React from 'react';
import { Flame, Star, Utensils, Beer, Timer } from 'lucide-react';

const MENU_CATEGORIES = [
  {
    title: "From The Grill",
    icon: <Utensils size={20} className="text-cedar" />,
    items: [
      { name: "Delta Steak Special", price: "Market", desc: "A hearty, hand-cut steak grilled over open flames, served with lodge sides." },
      { name: "Clearwater Burger", price: "$16.50", desc: "Our signature blend beef patty topped with smoked cheddar and caramelized onions." },
      { name: "Remington Roast", price: "$24.00", desc: "Slow-roasted beef served family-style with seasonal root vegetables." }
    ]
  },
  {
    title: "The Tavern",
    icon: <Beer size={20} className="text-cedar" />,
    items: [
      { name: "Lodge Wings", price: "$14.00", desc: "Crispy wings tossed in our house-made spicy wilderness sauce." },
      { name: "Wilderness Nachos", price: "$15.50", desc: "A massive sharing plate of house-fried chips with all the classic fixings." },
      { name: "Local Drafts", price: "$7.00+", desc: "A rotating selection of the finest Alaskan brews and classic favorites." }
    ]
  }
];

const MenuSection: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white border-y border-slate-100" id="menu">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-8">
          <div className="space-y-4">
            <span className="text-cedar font-bold tracking-[0.5em] uppercase text-xs">A Taste of Tradition</span>
            <h2 className="text-6xl md:text-9xl font-serif text-forest uppercase leading-none">The <span className="text-cedar">Grill.</span></h2>
          </div>
          <div className="p-8 bg-forest text-white rounded flex items-center gap-6 shadow-2xl relative overflow-hidden">
             <Timer className="text-cedar animate-pulse" size={32} />
             <div className="flex flex-col relative z-10">
               <span className="text-[10px] uppercase font-bold tracking-widest text-cedar">Serving 4pm - 11pm</span>
               <span className="text-sm font-bold uppercase tracking-widest">Dinner & Drinks Daily</span>
             </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-24">
          {MENU_CATEGORIES.map((cat, i) => (
            <div key={i} className="space-y-16">
              <div className="flex items-center gap-6 pb-6 border-b-4 border-cedar/20">
                {cat.icon}
                <h3 className="text-5xl font-serif text-forest uppercase tracking-tight">{cat.title}</h3>
              </div>
              <div className="grid gap-14">
                {cat.items.map((item, j) => (
                  <div key={j} className="group relative">
                    <div className="flex justify-between items-baseline mb-4">
                      <h4 className="text-3xl font-serif text-forest group-hover:text-cedar transition-colors leading-none uppercase">{item.name}</h4>
                      <span className="text-xl font-bold text-cedar ml-6 tabular-nums">{item.price}</span>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-md font-light italic">{item.desc}</p>
                    <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Star size={14} className="text-cedar fill-cedar" />
                      <span className="text-[10px] uppercase font-bold tracking-widest text-cedar">Guest Favorite</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-40 p-20 bg-forest rounded text-center relative overflow-hidden text-white shadow-2xl border-t-8 border-cedar">
          <div className="absolute top-0 right-0 p-12 opacity-5">
             <Utensils size={300} />
          </div>
          <h3 className="text-4xl md:text-7xl font-serif mb-8 uppercase">Family Style Comfort</h3>
          <p className="text-white/60 mb-12 max-w-2xl mx-auto text-xl font-light">
            Bringing people together for 70 years. Whether you're a local or just passing through the Delta, you have a seat at our table.
          </p>
          <a href="tel:9078955152" className="inline-block bg-cedar text-white px-20 py-6 rounded font-black uppercase text-xs tracking-[0.4em] hover:bg-white hover:text-forest transition-all shadow-xl">
            Inquire: (907) 895-5152
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
