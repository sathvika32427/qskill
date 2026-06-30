import React from 'react';
import { FaGoogle, FaAmazon, FaMicrosoft, FaApple, FaBuilding } from 'react-icons/fa';

export default function HiringPartners() {
  const partners = [
    { name: "Google", icon: FaGoogle, color: "text-blue-400" },
    { name: "Amazon", icon: FaAmazon, color: "text-amber-500" },
    { name: "Microsoft", icon: FaMicrosoft, color: "text-blue-500" },
    { name: "Apple", icon: FaApple, color: "text-slate-200" },
    { name: "Adobe", icon: FaBuilding, color: "text-red-500" },
    { name: "Salesforce", icon: FaBuilding, color: "text-cyan-400" },
    { name: "Razorpay", icon: FaBuilding, color: "text-blue-600" },
    { name: "Goldman Sachs", icon: FaBuilding, color: "text-yellow-500" }
  ];

  return (
    <section className="relative py-16 bg-brand-dark-card border-y border-brand-dark-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-8 text-center">
        <h4 className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
          Our Graduates Work At
        </h4>
      </div>

      {/* Infinite Marquee Slider */}
      <div className="marquee-container relative flex items-center">
        {/* Left and Right Blur Gradients for transition fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-brand-dark-card to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-brand-dark-card to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee whitespace-nowrap">
          {/* First set of companies */}
          <div className="flex space-x-12 sm:space-x-16 items-center px-4">
            {partners.map((partner, idx) => {
              const Icon = partner.icon;
              return (
                <div 
                  key={`p1-${idx}`} 
                  className="flex items-center space-x-3 bg-brand-dark/40 border border-white/5 py-3 px-6 rounded-2xl select-none"
                >
                  <Icon className={`text-xl sm:text-2xl ${partner.color}`} />
                  <span className="text-sm sm:text-base font-extrabold text-slate-300 tracking-tight">
                    {partner.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Duplicate set for infinite loop smoothness */}
          <div className="flex space-x-12 sm:space-x-16 items-center px-4">
            {partners.map((partner, idx) => {
              const Icon = partner.icon;
              return (
                <div 
                  key={`p2-${idx}`} 
                  className="flex items-center space-x-3 bg-brand-dark/40 border border-white/5 py-3 px-6 rounded-2xl select-none"
                >
                  <Icon className={`text-xl sm:text-2xl ${partner.color}`} />
                  <span className="text-sm sm:text-base font-extrabold text-slate-300 tracking-tight">
                    {partner.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
