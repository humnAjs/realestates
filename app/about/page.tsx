import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white pt-20">
      {/* Real Estate Editorial Header */}
      <section className="bg-blue-950 text-blue-100 py-32 px-4 text-center relative overflow-hidden">
        {/* Subtle grid pattern for a technical/architectural feel */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <span className="text-emerald-400 text-[10px] md:text-xs tracking-[0.5em] font-bold uppercase mb-6 block">
            Our Legacy
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-8 tracking-tighter">
            Built on <span className="text-emerald-400">Trust.</span>
          </h1>
          <p className="max-w-2xl mx-auto font-light leading-relaxed text-blue-200/70 text-lg md:text-xl">
            For over 18 years, RAFI Real Estates has been the cornerstone of premium property solutions in Rawalpindi and Islamabad.
          </p>
        </div>
      </section>

      {/* Narrative Content Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Professional Architecture Image */}
          <div className="relative h-[500px] md:h-[700px] w-full overflow-hidden shadow-2xl group bg-blue-50">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
              alt="Modern Real Estate Development" 
              className="object-cover w-full h-full transition-all duration-1000 ease-in-out group-hover:scale-105"
            />
            {/* Emerald frame overlay */}
            <div className="absolute inset-0 border-[20px] border-emerald-500/10 m-6"></div>
          </div>

          {/* Brand Narrative */}
          <div className="flex flex-col items-start">
            <h4 className="text-blue-900 text-[11px] tracking-[0.3em] uppercase font-bold mb-4">
              The RAFI Advantage
            </h4>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-950 mb-8 leading-tight">
              A Legacy of Excellence <br/> in Every Square Foot
            </h2>
            
            <div className="space-y-6 text-slate-600 font-light text-lg leading-relaxed">
              <p>
                Founded on the principles of transparency and deep local expertise, **RAFI Real Estates** has navigated the evolving landscape of Rawalpindi’s property market for nearly two decades. We don't just sell property; we facilitate dreams.
              </p>
              <p>
                From the lush expanses of Gulberg Greens to the rising commercial hubs of Islamabad, our team provides technical excellence in investment advice, rental management, and property sales. Our commitment is to ensure your comfort is always our first priority.
              </p>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-6 items-center w-full sm:w-auto">
              <Link 
                href="/locations" 
                className="px-10 py-4 bg-blue-950 hover:bg-emerald-600 text-white text-[11px] tracking-[0.3em] uppercase font-bold transition-all duration-500 shadow-xl rounded-sm"
              >
                View Our Areas
              </Link>
              <div className="flex flex-col">
                <span className="text-[9px] tracking-widest uppercase text-slate-400">
                  Established in <span className="text-blue-900 font-bold">2008</span>
                </span>
                <span className="text-[9px] tracking-widest uppercase text-emerald-600 font-medium">
                  Verified Real Estate Agency
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Stat/Quote Section */}
      <section className="bg-blue-50 py-24 px-6 text-center border-y border-blue-100">
        <div className="max-w-3xl mx-auto">
          <p className="text-2xl md:text-4xl font-bold text-blue-950 leading-relaxed mb-6">
            "Facilitating property investments with the same care we would give our own families."
          </p>
          <div className="h-1 w-20 bg-emerald-500 mx-auto mb-4"></div>
          <span className="text-[10px] tracking-[0.4em] uppercase text-blue-900 font-bold">The RAFI Estates Promise</span>
        </div>
      </section>
    </main>
  );
}