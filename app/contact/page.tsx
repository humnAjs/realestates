"use client";

import React, { useState } from 'react';

export default function ContactPage() {
  // 1. State to manage form data
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    interest: 'Sales & Purchase',
    message: ''
  });

  // 2. State to manage submission status
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Simulate an API call (You can connect this to a real backend later)
    setTimeout(() => {
      console.log("Form Submitted:", formData);
      setStatus('success');
      // Reset form after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <main className="min-h-screen bg-white pt-20 flex flex-col">
      
      {/* Real Estate Editorial Header */}
      <section className="bg-blue-950 text-blue-100 py-32 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-emerald-400 text-[10px] md:text-xs tracking-[0.5em] font-bold uppercase mb-6 block">
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tighter">
            Schedule a <span className="text-emerald-400">Consultation</span>
          </h1>
          <p className="max-w-2xl mx-auto font-light leading-relaxed text-blue-200/70 text-lg md:text-xl">
            Whether you are looking to buy, sell, or rent, our team is ready to provide you with 18 years of market-leading insights.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Office Information */}
          <div className="flex flex-col items-start pt-4">
            <h2 className="text-4xl font-bold text-blue-950 mb-10">Office Details</h2>
            
            <div className="mb-12 border-l-2 border-emerald-500 pl-8 py-2">
              <h4 className="text-emerald-600 text-[10px] tracking-[0.3em] font-bold uppercase mb-4">Headquarters</h4>
              <p className="text-slate-600 font-light text-lg leading-relaxed">
                RAFI Real Estates<br />
                Rawalpindi & Islamabad, Pakistan
              </p>
            </div>

            <div className="mb-12 border-l-2 border-emerald-500 pl-8 py-2">
              <h4 className="text-emerald-600 text-[10px] tracking-[0.3em] font-bold uppercase mb-4">Direct Contact</h4>
              <p className="text-slate-600 font-light text-lg mb-2">
                <a href="mailto:realestates@gmail.com" className="hover:text-emerald-600 transition-colors">realestates@gmail.com</a>
              </p>
              <p className="text-blue-950 font-bold text-2xl mt-2">
                <a href="tel:03334556777" className="hover:text-emerald-600 transition-colors">0333 4556777</a>
              </p>
            </div>

            <div className="mt-auto bg-blue-50 p-6 rounded-sm w-full">
              <p className="text-[10px] tracking-widest uppercase text-blue-900 font-bold mb-2">Service Hours</p>
              <p className="text-xs text-slate-500">Mon — Sat: 10:00 AM - 8:00 PM</p>
              <p className="text-xs text-slate-500">Sunday: By Appointment Only</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-blue-50 relative">
            <h3 className="text-2xl font-bold text-blue-950 mb-8">Property Inquiry</h3>
            
            {status === 'success' ? (
              <div className="py-20 text-center animate-fade-in">
                <div className="text-emerald-500 text-5xl mb-4">✓</div>
                <h4 className="text-2xl font-bold text-blue-950">Message Sent!</h4>
                <p className="text-slate-500 mt-2">We will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-[10px] tracking-[0.2em] text-slate-500 uppercase font-bold">Full Name</label>
                    <input 
                      type="text" id="name" required
                      value={formData.name} onChange={handleChange}
                      className="border-b border-slate-200 py-3 focus:outline-none focus:border-emerald-500 transition-colors bg-transparent text-blue-950 text-sm font-medium" 
                      placeholder="Your Name" 
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-[10px] tracking-[0.2em] text-slate-500 uppercase font-bold">Phone Number</label>
                    <input 
                      type="tel" id="phone" required
                      value={formData.phone} onChange={handleChange}
                      className="border-b border-slate-200 py-3 focus:outline-none focus:border-emerald-500 transition-colors bg-transparent text-blue-950 text-sm font-medium" 
                      placeholder="03XX XXXXXXX" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="interest" className="text-[10px] tracking-[0.2em] text-slate-500 uppercase font-bold">Area of Interest</label>
                  <select 
                    id="interest" 
                    value={formData.interest} onChange={handleChange}
                    className="border-b border-slate-200 py-3 focus:outline-none focus:border-emerald-500 transition-colors bg-transparent text-blue-950 text-sm font-medium"
                  >
                    <option>Sales & Purchase</option>
                    <option>Apartment Rentals</option>
                    <option>Commercial Investment</option>
                    <option>Gulberg Greens Specialist</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[10px] tracking-[0.2em] text-slate-500 uppercase font-bold">Message</label>
                  <textarea 
                    id="message" rows={3} required
                    value={formData.message} onChange={handleChange}
                    className="border-b border-slate-200 py-3 focus:outline-none focus:border-emerald-500 transition-colors bg-transparent text-blue-950 text-sm font-medium resize-none" 
                    placeholder="Describe your requirements..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'sending'}
                  className="mt-6 px-12 py-5 bg-blue-950 hover:bg-emerald-600 text-white text-[11px] tracking-[0.4em] uppercase font-bold transition-all duration-500 shadow-xl disabled:bg-slate-400"
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}