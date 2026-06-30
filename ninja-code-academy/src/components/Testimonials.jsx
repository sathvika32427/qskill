import React from 'react';
import { testimonials } from '../data/reviewsData';
import { FaStar, FaQuoteRight } from 'react-icons/fa';

export default function Testimonials() {
  return (
    <section className="relative py-24 bg-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Student Reviews
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Loved by Thousands of Engineers
          </h3>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Here's what our students have to say about the quality of curriculum, depth of materials, and doubt resolution.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((test) => (
            <div 
              key={test.id} 
              className="p-6 rounded-3xl glass-panel border border-white/5 hover:border-slate-800 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Star Ratings */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar 
                      key={i} 
                      className={`text-sm ${
                        i < test.rating ? 'text-amber-400' : 'text-slate-700'
                      }`} 
                    />
                  ))}
                </div>

                {/* Review comment */}
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed mb-6">
                  "{test.comment}"
                </p>
              </div>

              {/* Student Bio */}
              <div className="flex items-center space-x-3 pt-4 border-t border-brand-dark-border">
                <img 
                  src={test.avatar} 
                  alt={test.name} 
                  className="w-10 h-10 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <h4 className="text-xs font-bold text-white leading-tight">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                    {test.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
