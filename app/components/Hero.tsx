"use client";

import React from 'react';

export default function Hero() {
  const CONTACT_LINK = "/contact";
  const HERO_IMAGE = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000";

  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-blue-50 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={HERO_IMAGE} 
          alt="RAFI Real Estates Luxury Home" 
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
        {/* Dual Layer Overlay: One for top-down contrast (for Navbar) and one for side-to-side (for Content) */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/80 via-blue-900/40 to-emerald-900/20"></div>
      </div>

      <div className="relative z-20 w-full max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-8xl font-black text-white leading-tight tracking-tight mb-6 animate-fade-in">
            Your Comfort, <br />
            <span className="text-emerald-400">Our Priority.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-blue-50 font-light mb-10 max-w-xl leading-relaxed">
            Welcome to <span className="font-bold">RAFI Real Estates</span>. 18 years of excellence in helping families find their perfect home across Rawalpindi.
          </p>

          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href={CONTACT_LINK}
              className="px-10 py-5 bg-emerald-500 text-white text-xs tracking-widest uppercase font-bold rounded-full hover:bg-white hover:text-blue-900 transition-all shadow-xl text-center"
            >
              Explore Listings
            </a>
            <a 
              href="tel:03334556777"
              className="px-10 py-5 border-2 border-white/50 text-white text-xs tracking-widest uppercase font-bold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all text-center"
            >
              Call 0333 4556777
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slow-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-slow-zoom { animation: slow-zoom 20s infinite alternate ease-in-out; }
        .animate-fade-in { animation: fadeIn 1.2s ease-out; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}