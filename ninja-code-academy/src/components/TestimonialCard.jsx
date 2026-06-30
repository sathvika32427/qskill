import React from 'react';
import { FaStar, FaQuoteLeft, FaBuilding } from 'react-icons/fa';

export default function TestimonialCard({ story }) {
  return (
    <div className="p-6 rounded-3xl glass-panel border border-white/5 flex flex-col justify-between h-[250px] relative select-none">
      <div>
        <div className="flex items-center justify-between mb-4">
          {/* Rating stars */}
          <div className="flex items-center space-x-0.5">
            {[...Array(5)].map((_, i) => (
              <FaStar 
                key={i} 
                className={`text-xs ${
                  i < story.rating ? 'text-amber-400' : 'text-slate-700'
                }`} 
              />
            ))}
          </div>
          
          <div className="flex items-center space-x-1 text-[10px] text-slate-300 font-bold bg-brand-dark/50 px-2.5 py-1 rounded-lg border border-brand-dark-border">
            <FaBuilding className="text-brand-orange text-[9px]" />
            <span>{story.company}</span>
          </div>
        </div>

        <FaQuoteLeft className="text-slate-700 text-2xl absolute top-14 left-4 opacity-25 pointer-events-none" />
        <p className="text-xs sm:text-sm text-slate-300 italic font-light leading-relaxed pl-5 line-clamp-4">
          "{story.review}"
        </p>
      </div>

      <div className="flex items-center space-x-3 pt-3 border-t border-brand-dark-border mt-3">
        <img 
          src={story.avatar} 
          alt={story.name} 
          className="w-10 h-10 rounded-full object-cover border border-brand-orange/30"
        />
        <div>
          <h4 className="text-xs font-bold text-white leading-tight">{story.name}</h4>
          <p className="text-[10px] text-brand-orange font-bold mt-0.5">{story.package}</p>
        </div>
      </div>
    </div>
  );
}
