import React from 'react';

export default function RentalsPage() {
  const rentalListings = [
    {
      src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=800&auto=format&fit=crop",
      title: "Luxury 3-Bed Apartment",
      location: "Gulberg Greens, Islamabad",
      price: "150,000",
      type: "Furnished"
    },
    {
      src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=800&auto=format&fit=crop",
      title: "Executive Studio",
      location: "Bahria Town Phase 8",
      price: "65,000",
      type: "Modern"
    },
    {
      src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop",
      title: "Corporate Office Suite",
      location: "Blue Area, Islamabad",
      price: "280,000",
      type: "Commercial"
    },
    {
      src: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?q=80&w=800&auto=format&fit=crop",
      title: "Semi-Furnished House",
      location: "Soan Gardens, Rawalpindi",
      price: "95,000",
      type: "Family Home"
    }
  ];

  return (
    <main className="min-h-screen bg-white pt-24">
      {/* Page Header */}
      <section className="py-20 px-6 text-center max-w-5xl mx-auto border-b border-blue-50">
        <span className="text-emerald-600 text-[10px] tracking-[0.5em] font-bold uppercase mb-4 block">
          Premium Rentals
        </span>
        <h1 className="text-5xl md:text-7xl font-black text-blue-950 mb-6 tracking-tighter">
          Exclusive Living.
        </h1>
        <p className="text-slate-500 font-light text-lg max-w-2xl mx-auto">
          From executive suites to luxury family homes, we manage the finest rental inventory in the region with 18 years of trust.
        </p>
      </section>

      {/* Rentals Grid */}
      <section className="px-6 lg:px-12 max-w-7xl mx-auto py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {rentalListings.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative aspect-[16/9] overflow-hidden bg-blue-50 mb-6">
                <img 
                  src={item.src} 
                  alt={item.title} 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white px-4 py-1 shadow-sm">
                  <span className="text-[10px] font-bold text-blue-900 uppercase tracking-widest">{item.type}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-blue-950 mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-sm font-light uppercase tracking-widest">{item.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-emerald-600 font-bold text-xl">PKR {item.price}</p>
                  <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Per Month</p>
                </div>
              </div>
              <div className="mt-4 h-[1px] w-full bg-slate-100 group-hover:bg-emerald-500 transition-colors duration-500"></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 p-12 bg-blue-50 text-center border border-blue-100">
          <h3 className="text-blue-950 font-bold text-2xl mb-4">List Your Property With Us</h3>
          <p className="text-slate-500 mb-8 max-w-lg mx-auto">Want to rent out your property to verified tenants? Let our rental management team handle everything.</p>
          <a 
            href="tel:03334556777" 
            className="inline-block px-10 py-4 bg-blue-950 text-white text-[11px] tracking-[0.3em] uppercase font-bold hover:bg-emerald-600 transition-all"
          >
            Contact Rental Manager
          </a>
        </div>
      </section>
    </main>
  );
}