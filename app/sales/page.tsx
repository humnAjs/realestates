import React from 'react';

export default function SalesPage() {
  // Premium Property Listings reflecting the RAFI Real Estates portfolio
  const portfolio = [
    {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
      title: "Luxury Villa",
      type: "Gulberg Greens, Islamabad",
      price: "12.5 Crore"
    },
    {
      src: "https://images.unsplash.com/photo-1600607687940-47a0f9259017?q=80&w=800&auto=format&fit=crop",
      title: "Modern Apartment",
      type: "Bahria Town Phase 7",
      price: "2.8 Crore"
    },
    {
      src: "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?q=80&w=800&auto=format&fit=crop",
      title: "Commercial Plot",
      type: "Blue Area, Islamabad",
      price: "18.0 Crore"
    },
    {
      src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop",
      title: "Designer House",
      type: "DHA Phase 2",
      price: "9.5 Crore"
    },
    {
      src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
      title: "Penthouse Suite",
      type: "E-11, Islamabad",
      price: "4.2 Crore"
    },
    {
      src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop",
      title: "Family Residence",
      type: "Soan Gardens",
      price: "3.5 Crore"
    },
  ];

  const CONTACT_LINK = "tel:03334556777";

  return (
    <main className="min-h-screen bg-white pt-24">
      {/* Editorial Header */}
      <section className="py-24 px-6 text-center max-w-5xl mx-auto border-b border-blue-50">
        <span className="text-emerald-600 text-[10px] md:text-xs tracking-[0.6em] font-bold uppercase mb-6 block">
          Sales & Purchase Portfolio
        </span>
        <h1 className="text-5xl md:text-8xl font-black text-blue-950 mb-8 tracking-tighter">
          Prime Assets.
        </h1>
        <p className="text-slate-500 font-light text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Explore our curated selection of high-value properties across Rawalpindi and Islamabad, 
          backed by <span className="text-blue-900 font-bold">18 years of market expertise.</span>
        </p>
      </section>

      {/* Luxury Property Grid */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {portfolio.map((item, index) => (
            <div key={index} className="group relative overflow-hidden bg-blue-50 shadow-sm border border-blue-100 rounded-sm">
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={item.src} 
                  alt={item.title} 
                  className="object-cover w-full h-full transition-all duration-1000 ease-in-out group-hover:scale-110"
                />
                
                {/* Elegant Minimal Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                  <span className="text-emerald-400 text-[9px] tracking-[0.3em] uppercase mb-2 font-bold">
                    {item.type}
                  </span>
                  <h3 className="text-white text-2xl font-bold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-blue-200 font-medium tracking-widest text-sm italic">
                    PKR {item.price}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Booking Call to Action */}
        <div className="mt-32 text-center bg-blue-950 py-20 px-6 rounded-lg shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">Looking to Secure an Investment?</h2>
          <p className="text-blue-200 mb-10 max-w-xl mx-auto font-light">
            Whether you are buying your first home or expanding your commercial portfolio, our experts are ready to guide you.
          </p>
          <a 
            href={CONTACT_LINK}
            className="inline-block px-14 py-5 bg-emerald-500 hover:bg-white hover:text-blue-950 text-white text-[11px] tracking-[0.4em] uppercase font-bold transition-all duration-500 shadow-xl relative z-10"
          >
            Inquire Now
          </a>
        </div>
      </section>

      {/* Trust Badge */}
      <div className="pb-12 text-center">
        <p className="text-[10px] tracking-widest uppercase text-slate-400">
          Exclusive Inventory by <span className="text-blue-900 font-bold">RAFI REAL ESTATES</span>
        </p>
      </div>
    </main>
  );
}