import React from 'react';
import { pathsData } from '../data/pathsData';
import { FaLongArrowAltRight, FaBriefcase, FaGraduationCap, FaDollarSign } from 'react-icons/fa';

export default function LearningPaths() {
  return (
    <section id="paths" className="relative py-24 bg-brand-dark-card border-y border-brand-dark-border overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Career Guidance
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curated Career Learning Paths
          </h3>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Don't get lost in infinite online courses. Choose a structured learning path designed by tech architects to take you from hello-world to tech leader.
          </p>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {pathsData.map((path) => (
            <div 
              key={path.id}
              className="relative p-6 sm:p-8 rounded-3xl glass-panel border border-white/5 hover:border-indigo-500/25 transition-all duration-300 shadow-xl group flex flex-col justify-between"
            >
              <div>
                {/* Accent Tag Line */}
                <div className="flex justify-between items-start mb-6">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    path.difficulty === 'Beginner' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  }`}>
                    {path.difficulty}
                  </span>
                  
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400 bg-brand-dark/40 px-3 py-1.5 rounded-xl border border-brand-dark-border">
                    <span className="font-medium text-white">{path.duration}</span>
                  </div>
                </div>

                <h4 className="text-xl sm:text-2xl font-black text-white mb-3 group-hover:text-indigo-400 transition-colors duration-200">
                  {path.title}
                </h4>
                
                <p className="text-sm text-slate-400 mb-6 font-light leading-relaxed">
                  {path.description}
                </p>

                {/* Steps Visual Layout */}
                <div className="space-y-4 mb-8">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
                    Curriculum Milestones
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {path.steps.map((step, index) => (
                      <div 
                        key={index}
                        className="flex items-center space-x-2.5 bg-brand-dark/40 border border-brand-dark-border p-3 rounded-2xl"
                      >
                        <div className="w-6 h-6 rounded-lg bg-indigo-500/10 flex items-center justify-center text-[10px] font-bold text-indigo-400 border border-indigo-500/20">
                          0{index + 1}
                        </div>
                        <span className="text-xs text-slate-300 font-medium truncate">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Path Metadata (Roles & Salaries) */}
              <div className="pt-6 border-t border-brand-dark-border mt-auto">
                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center space-x-1">
                      <FaDollarSign className="text-emerald-400" />
                      <span>Average CTC</span>
                    </span>
                    <span className="text-sm sm:text-base font-extrabold text-emerald-400">
                      {path.avgSalary}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center space-x-1">
                      <FaBriefcase className="text-indigo-400" />
                      <span>Target Roles</span>
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-200 truncate block">
                      {path.roles.join(', ')}
                    </span>
                  </div>
                </div>

                <a 
                  href="#courses"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-2xl text-xs transition-colors duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/10"
                >
                  <span>Start Learning Journey</span>
                  <FaLongArrowAltRight className="text-sm animate-pulse" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
