import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-blue-950 text-blue-100 py-20 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        <div className="md:col-span-1">
          <h3 className="text-2xl font-bold text-white mb-6">
            RAFI <span className="text-emerald-400">Real Estates</span>
          </h3>
          <p className="text-sm leading-relaxed font-light text-blue-200/70">
            A legacy of 18 years in providing premium real estate solutions across Rawalpindi and Islamabad.
          </p>
        </div>
        
        <div>
          <h4 className="text-emerald-400 text-xs tracking-widest uppercase mb-8 font-bold">Quick Links</h4>
          <ul className="text-sm font-light space-y-3">
            <li className="hover:text-white transition-colors cursor-pointer">Gulberg Greens</li>
            <li className="hover:text-white transition-colors cursor-pointer">DHA</li>
            <li className="hover:text-white transition-colors cursor-pointer">Bahria</li>
            <li className="hover:text-white transition-colors cursor-pointer">Soan Gardens</li>
          </ul>
        </div>

        <div>
          <h4 className="text-emerald-400 text-xs tracking-widest uppercase mb-8 font-bold">Contact</h4>
          <div className="flex flex-col gap-3 text-sm font-light">
            <a href="mailto:realestats@gmail.com" className="hover:text-emerald-300">realestats@gmail.com</a>
            <p className="text-white font-medium">0333 4556777</p>
            <p className="text-blue-300/60">Rawalpindi, Pakistan</p>
          </div>
        </div>

        <div>
          <h4 className="text-emerald-400 text-xs tracking-widest uppercase mb-8 font-bold">Services</h4>
          <div className="flex flex-col gap-3 text-sm font-light">
            <Link href="/rentals" className="hover:text-white">Apartment Rentals</Link>
            <Link href="/sales" className="hover:text-white">Sale & Purchase</Link>
            <Link href="/consultancy" className="hover:text-white">Investment Advice</Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-8 mt-20 pt-8 border-t border-blue-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-widest uppercase">
        <div className="text-blue-400">
          © {currentYear} RAFI REAL ESTATES. BUILT FOR COMFORT.
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-400 font-bold">18 Years of Trust</span>
        </div>
      </div>
    </footer>
  );
}