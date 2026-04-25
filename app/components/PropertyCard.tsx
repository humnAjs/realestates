// app/components/PropertyCard.tsx
import React from 'react';

interface PropertyProps {
  image: string;
  price: string;
  title: string;
  location: string;
  type: string; // "For Sale" or "For Rent"
}

export default function PropertyCard({ image, price, title, location, type }: PropertyProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-slate-100">
      <div className="relative h-64 overflow-hidden">
        <div className="absolute top-4 left-4 z-10 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
          {type}
        </div>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      <div className="p-6">
        <p className="text-emerald-600 font-black text-2xl mb-1" style={{ fontFamily: 'var(--font-montserrat)' }}>
          {price}
        </p>
        <h3 className="text-slate-900 font-bold text-lg leading-tight mb-2">
          {title}
        </h3>
        <p className="text-slate-500 text-sm flex items-center gap-1">
          📍 {location}
        </p>
        <button className="w-full mt-6 py-4 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-emerald-600 transition-colors">
          View Property Details
        </button>
      </div>
    </div>
  );
}