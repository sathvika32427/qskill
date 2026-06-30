import React from 'react';
import { FaUsers, FaLaptopCode, FaHandshake, FaBriefcase } from 'react-icons/fa';

export default function Stats() {
  const statsList = [
    {
      id: 1,
      number: "100,000+",
      label: "Students Enrolled",
      icon: FaUsers,
      color: "text-brand-orange bg-brand-orange/10",
      description: "Mentored worldwide"
    },
    {
      id: 2,
      number: "50+",
      label: "Premium Courses",
      icon: FaLaptopCode,
      color: "text-indigo-400 bg-indigo-500/10",
      description: "CS Foundation & Dev"
    },
    {
      id: 3,
      number: "12 LPA",
      label: "Average Package",
      icon: FaBriefcase,
      color: "text-emerald-400 bg-emerald-500/10",
      description: "Top placement bracket"
    },
    {
      id: 4,
      number: "150+",
      label: "Hiring Partners",
      icon: FaHandshake,
      color: "text-amber-400 bg-amber-500/10",
      description: "Elite product companies"
    }
  ];

  return (
    <section className="relative py-12 bg-brand-dark/50 border-y border-brand-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {statsList.map((stat) => {
            const Icon = stat.icon;
            return (
              <div 
                key={stat.id}
                className="relative group p-6 rounded-2xl glass-panel border border-white/5 hover:border-brand-orange/20 transition-all duration-300 flex flex-col items-center text-center"
              >
                {/* Floating Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${stat.color}`}>
                  <Icon className="text-xl" />
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  {stat.number}
                </h3>
                
                <p className="text-xs sm:text-sm font-semibold text-slate-200 mb-0.5">
                  {stat.label}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500 font-light">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
