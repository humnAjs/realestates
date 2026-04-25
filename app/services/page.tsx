import React from 'react';

export default function ServicesPage() {
  const CONTACT_LINK = "/contact";

  // Categorized services based on RAFI Real Estates' exclusive offerings
  const serviceCategories = [
    {
      category: "Residential Sales",
      tagline: "Your perfect home, found with 18 years of expertise.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200",
      services: [
        { name: "Luxury Villas", detail: "Exclusive listings in Gulberg Greens and DHA Phase 1-5." },
        { name: "Modern Apartments", detail: "High-rise living solutions in Bahria Town and Islamabad." },
        { name: "Plot Procurement", detail: "Secure purchase of residential plots with verified documentation." },
        { name: "First-Time Buyer Guide", detail: "Professional consultancy for new families entering the market." }
      ]
    },
    {
      category: "Commercial Investment",
      tagline: "Maximizing ROI through strategic property selection.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200",
      services: [
        { name: "Corporate Offices", detail: "Prime business spaces in Blue Area and commercial hubs." },
        { name: "Retail Spaces", detail: "High-traffic shop locations for maximum brand visibility." },
        { name: "Market Analysis", detail: "Data-driven insights into future real estate growth trends." },
        { name: "Portfolio Management", detail: "Scaling your wealth through diversified property assets." }
      ]
    },
    {
      category: "Rental Management",
      tagline: "Meticulous care for owners and tenants alike.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200",
      services: [
        { name: "Property Listings", detail: "Market-leading visibility for your rental properties." },
        { name: "Tenant Screening", detail: "Ensuring high-reliability occupants for your peace of mind." },
        { name: "Legal Documentation", detail: "Hassle-free rent agreements and verification services." },
        { name: "Rent Collection", detail: "Professional financial management for property owners." }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      
      {/* Real Estate Header */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 text-center border-b border-blue-50">
        <div className="max-w-4xl mx-auto">
          <span className="text-emerald-600 text-[10px] md:text-xs tracking-[0.5em] font-bold uppercase mb-6 block">
            The RAFI Advantage
          </span>
          <h1 className="text-5xl md:text-8xl font-black text-blue-950 mb-8 tracking-tighter">
            Our Expertise.
          </h1>
          <p className="text-slate-500 font-light leading-relaxed text-lg md:text-xl max-w-2xl mx-auto">
            "Providing technical excellence in real estate solutions across Rawalpindi and Islamabad since 2008."
          </p>
        </div>
      </section>

      {/* Services Listing - Alternating Layout */}
      <section className="py-20 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col gap-32 md:gap-48">
          
          {serviceCategories.map((cat, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-start`}
            >
              
              {/* Category Visual */}
              <div className="w-full lg:w-5/12">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-blue-50 shadow-2xl">
                  <img 
                    src={cat.image} 
                    alt={cat.category} 
                    className="object-cover w-full h-full transition-all duration-1000 ease-in-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 border-[15px] border-emerald-500/10 m-4"></div>
                </div>
              </div>

              {/* Category Details */}
              <div className="w-full lg:w-7/12 flex flex-col pt-4">
                <h2 className="text-4xl md:text-6xl font-bold text-blue-950 mb-4">
                  {cat.category}
                </h2>
                <p className="text-emerald-600 text-[11px] tracking-[0.3em] uppercase font-bold mb-12">
                  {cat.tagline}
                </p>
                
                {/* Individual Service Menu */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {cat.services.map((item, idx) => (
                    <div key={idx} className="group border-b border-slate-100 pb-6">
                      <h3 className="text-lg font-bold text-blue-900 mb-2 group-hover:text-emerald-600 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-slate-500 font-light text-sm leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-16">
                  <a 
                    href={CONTACT_LINK}
                    className="inline-flex items-center text-blue-950 text-[10px] tracking-[0.4em] uppercase font-black group"
                  >
                    Request Consultation
                    <span className="ml-4 h-[1px] w-12 bg-emerald-500 group-hover:w-20 transition-all duration-500"></span>
                  </a>
                </div>
              </div>
              
            </div>
          ))}

        </div>
      </section>

      {/* Luxury Call to Action */}
      <section className="bg-blue-950 py-32 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Ready to secure your future?
          </h2>
          <p className="text-blue-200 font-light mb-12 text-sm md:text-base tracking-wide">
            Our definitive real estate finishing ensures you get the value you deserve in today's competitive market.
          </p>
          <a 
            href={CONTACT_LINK}
            className="px-12 py-5 bg-emerald-500 text-white text-[11px] tracking-[0.4em] uppercase font-bold hover:bg-white hover:text-blue-950 transition-all duration-500 rounded-sm"
          >
            Contact our Agents
          </a>
        </div>
      </section>
      
    </main>
  );
}