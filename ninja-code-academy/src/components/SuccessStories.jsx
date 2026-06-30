import React from 'react';
import { successStories } from '../data/reviewsData';
import { FaQuoteLeft, FaBuilding, FaGraduationCap } from 'react-icons/fa';

export default function SuccessStories() {
  return (
    <section id="success" className="relative py-24 bg-brand-dark-card border-y border-brand-dark-border overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Alumni Spotlight
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Real Stories, Real Placement Success
          </h3>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Read how graduates from diverse backgrounds—including non-CS majors and tier-3 colleges—unlocked engineering career success at top tech firms.
          </p>
        </div>

        {/* Success Stories Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {successStories.map((story) => (
            <div 
              key={story.id} 
              className="relative p-6 sm:p-8 rounded-3xl glass-panel border border-white/5 hover:border-brand-orange/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Hike and Placement Header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="bg-brand-orange/15 text-brand-orange text-xs font-extrabold px-3 py-1.5 rounded-full border border-brand-orange/25">
                    {story.packageIncrease}
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-300 font-semibold bg-brand-dark/50 px-3 py-1.5 rounded-xl border border-brand-dark-border">
                    <FaBuilding className="text-brand-orange" />
                    <span>{story.company}</span>
                  </div>
                </div>

                {/* Quote block */}
                <div className="relative mb-6">
                  <FaQuoteLeft className="text-slate-700 text-3xl absolute -top-4 -left-3 pointer-events-none opacity-40" />
                  <p className="text-xs sm:text-sm text-slate-300 italic font-light leading-relaxed pl-4 relative z-10">
                    "{story.quote}"
                  </p>
                </div>
              </div>

              {/* Alumni Footer Profile */}
              <div className="flex items-center space-x-4 pt-6 border-t border-brand-dark-border mt-6">
                <img 
                  src={story.avatar} 
                  alt={story.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-orange/40 shadow-md shadow-brand-orange/10"
                />
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">
                    {story.name}
                  </h4>
                  <p className="text-[11px] text-brand-orange font-semibold">
                    {story.role} @ {story.company}
                  </p>
                  <p className="text-[10px] text-slate-500 font-light flex items-center mt-0.5">
                    <FaGraduationCap className="mr-1 text-slate-600" />
                    {story.background}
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
