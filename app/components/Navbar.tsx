"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Add this import

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname(); // Get the current URL path

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  // Logic: If NOT on home page ("/") OR scrolled OR menu open -> show dark colors
  const isSubPage = pathname !== "/";
  const shouldShowSolidBg = scrolled || isOpen || isSubPage;

  const textColor = shouldShowSolidBg ? "text-blue-900" : "text-white";
  const brandColor = shouldShowSolidBg ? "text-blue-950" : "text-white";

  return (
    <nav 
      className={`fixed w-full z-[100] transition-all duration-500 ${
        shouldShowSolidBg
          ? "bg-white/95 backdrop-blur-md py-4 border-b border-blue-100 shadow-sm" 
          : "bg-transparent py-8"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center h-12">
          
          {/* Left Navigation */}
          <div className="hidden md:flex gap-10 items-center flex-1">
            <Link href="/rentals" className={`text-[11px] tracking-[0.2em] uppercase font-semibold hover:text-emerald-400 transition-colors ${textColor}`}>
              Rentals
            </Link>
            <Link href="/sales" className={`text-[11px] tracking-[0.2em] uppercase font-semibold hover:text-emerald-400 transition-colors ${textColor}`}>
              Sales & Purchase
            </Link>
          </div>

          {/* Central Brand */}
          <div className="flex-shrink-0 z-50 text-center">
            <Link href="/" onClick={closeMenu} className="flex flex-col items-center group">
              <span className={`text-2xl md:text-3xl font-extrabold tracking-tight transition-colors ${brandColor}`}>
                RAFI <span className="text-emerald-500">Real Estates</span>
              </span>
              <div className="h-[2px] w-8 group-hover:w-full bg-emerald-500 transition-all duration-500 mt-1"></div>
            </Link>
          </div>

          {/* Right Navigation */}
          <div className="hidden md:flex gap-10 items-center justify-end flex-1">
            <Link href="/locations" className={`text-[11px] tracking-[0.2em] uppercase font-semibold hover:text-emerald-400 transition-colors ${textColor}`}>
              Our Areas
            </Link>
            <Link 
              href="mailto:realestats@gmail.com" 
              className="px-6 py-2 bg-emerald-600 text-white text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-blue-900 transition-all duration-300 rounded-full shadow-lg"
            >
              Email Us
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              <div className="w-6 flex flex-col items-end gap-1.5">
                <span className={`h-[2px] transition-all ${isOpen ? "bg-blue-900 w-6 rotate-45 translate-y-2" : `w-6 ${shouldShowSolidBg ? 'bg-blue-900' : 'bg-white'}`}`}></span>
                <span className={`h-[2px] bg-emerald-500 transition-all ${isOpen ? "opacity-0" : "w-4"}`}></span>
                <span className={`h-[2px] transition-all ${isOpen ? "bg-blue-900 w-6 -rotate-45 -translate-y-2" : `w-5 ${shouldShowSolidBg ? 'bg-blue-900' : 'bg-white'}`}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white transition-opacity duration-500 md:hidden flex flex-col items-center justify-center ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
          <nav className="flex flex-col items-center gap-8 text-center">
            <Link href="/rentals" onClick={closeMenu} className="text-2xl font-bold text-blue-950">Rentals</Link>
            <Link href="/sales" onClick={closeMenu} className="text-2xl font-bold text-blue-950">Sales & Purchase</Link>
            <Link href="tel:03334556777" className="text-emerald-600 font-bold text-xl">0333 4556777</Link>
          </nav>
      </div>
    </nav>
  );
}