import Hero from './components/Hero';
import PropertyCard from './components/PropertyCard';
import Link from 'next/link';

export default function Home() {
  // We use data that matches your Sales and Rentals pages for consistency
  const featuredProperties = [
    {
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      price: "12.5 Crore",
      title: "Luxury Villa",
      location: "Gulberg Greens, Islamabad",
      type: "For Sale"
    },
    {
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800",
      price: "150,000 / mo",
      title: "Luxury 3-Bed Apartment",
      location: "Gulberg Greens, Islamabad",
      type: "For Rent"
    },
    {
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800",
      price: "9.5 Crore",
      title: "Designer House",
      location: "DHA Phase 2, Islamabad",
      type: "For Sale"
    }
  ];

  return (
    <main className="bg-white">
      <Hero />

      {/* Section 1: Trusted Stats */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Years Experience", val: "18+" },
            { label: "Properties Sold", val: "500+" },
            { label: "Happy Families", val: "1k+" },
            { label: "Prime Locations", val: "12+" },
          ].map((stat, i) => (
            <div key={i} className="group">
              <p className="text-4xl font-black text-blue-950 mb-1" style={{ fontFamily: 'var(--font-montserrat)' }}>{stat.val}</p>
              <p className="text-emerald-600 text-xs uppercase tracking-widest font-bold">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Services Overview */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-emerald-600 text-xs tracking-[0.3em] font-bold uppercase mb-4 block">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-black text-blue-950" style={{ fontFamily: 'var(--font-montserrat)' }}>Comprehensive Real Estate</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: "Property Sales", desc: "Expert guidance for buying and selling premium residential and commercial assets.", link: "/sales" },
            { title: "Rental Management", desc: "Connecting verified tenants with luxury homes and managing your rental income.", link: "/rentals" },
            { title: "Investment Advice", desc: "18 years of market data to help you secure high-yield real estate investments.", link: "/services" }
          ].map((service, i) => (
            <div key={i} className="p-10 bg-white border border-slate-100 rounded-3xl hover:shadow-2xl transition-all group">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl mb-6 group-hover:bg-emerald-500 transition-colors flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-emerald-500 group-hover:border-white rounded-md"></div>
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-6">{service.desc}</p>
              <Link href={service.link} className="text-emerald-600 font-bold text-sm hover:underline italic">Learn More →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Featured Listings */}
      <section className="py-24 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: 'var(--font-montserrat)' }}>Current <span className="text-emerald-400">Opportunities</span></h2>
              <p className="text-slate-400 text-lg max-w-xl">A glimpse into our exclusive portfolio in Rawalpindi and Islamabad.</p>
            </div>
            <Link href="/sales" className="px-10 py-4 bg-emerald-500 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-blue-950 transition-all">
              View All Listings
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProperties.map((prop, index) => (
              <PropertyCard key={index} {...prop} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center bg-blue-50 rounded-[3rem] p-12 md:p-24 border border-blue-100 relative overflow-hidden">
          <h2 className="text-3xl md:text-5xl font-black text-blue-950 mb-8" style={{ fontFamily: 'var(--font-montserrat)' }}>
            Start Your Journey <br /> With RAFI Today.
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/contact" className="px-12 py-5 bg-blue-950 text-white rounded-full font-bold uppercase tracking-widest text-xs hover:bg-emerald-600 transition-all">
              Book a Consultation
            </Link>
            <a href="tel:03334556777" className="px-12 py-5 border-2 border-blue-950 text-blue-950 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-blue-950 hover:text-white transition-all">
              Call Agent
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}