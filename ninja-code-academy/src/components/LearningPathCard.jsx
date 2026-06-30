import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaArrowRight, FaTasks } from 'react-icons/fa';

export default function LearningPathCard({ path, index }) {
  // Select color accent based on index
  const accents = [
    { text: "text-brand-orange bg-brand-orange/10 border-brand-orange/20", border: "hover:border-brand-orange/30", btn: "bg-brand-orange hover:bg-brand-orange-hover" },
    { text: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20", border: "hover:border-indigo-500/30", btn: "bg-indigo-600 hover:bg-indigo-500" },
    { text: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", border: "hover:border-emerald-500/30", btn: "bg-emerald-600 hover:bg-emerald-500" },
    { text: "text-teal-400 bg-teal-500/10 border-teal-500/20", border: "hover:border-teal-500/30", btn: "bg-teal-600 hover:bg-teal-500" }
  ];

  const colors = accents[index % accents.length];

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`rounded-3xl glass-panel border border-white/5 transition-all duration-300 flex flex-col justify-between h-full group ${colors.border} overflow-hidden`}
    >
      {/* Path Banner Image */}
      {path.image && (
        <div className="h-36 overflow-hidden relative">
          <img
            src={path.image}
            alt={path.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark-card via-transparent to-transparent opacity-65" />
        </div>
      )}

      <div className="p-6 sm:p-8 pt-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Card Header */}
          <div className="flex justify-between items-center mb-5">
            <div className={`px-3 py-1 rounded-xl border text-[10px] font-bold uppercase tracking-wide flex items-center space-x-1.5 ${colors.text}`}>
              <FaGraduationCap />
              <span>{path.difficulty}</span>
            </div>
            <span className="text-xs text-slate-500 font-mono font-medium">{path.duration}</span>
          </div>

          <h4 className="text-lg sm:text-xl font-black text-white mb-2 group-hover:text-brand-orange transition-colors duration-200">
            {path.title}
          </h4>

          <p className="text-xs text-slate-450 font-light leading-relaxed mb-5">
            {path.description}
          </p>

          {/* Roadmap visual items */}
          <div className="space-y-3 mb-6">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
              Milestone Map
            </span>
            <div className="relative pl-6 space-y-3 border-l border-brand-dark-border">
              {path.steps.map((step, idx) => (
                <div key={idx} className="relative">
                  {/* Node indicator */}
                  <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-brand-dark-card border-2 border-slate-700 group-hover:border-brand-orange transition-colors duration-300" />
                  <span className="text-xs text-slate-300 font-medium block">
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="pt-4 border-t border-brand-dark-border mt-auto flex flex-col space-y-3">
          <div className="flex justify-between text-xs text-slate-400">
            <span className="flex items-center space-x-1">
              <FaTasks className="text-slate-500" />
              <span>{path.roles ? path.roles[0] : "SWE"}</span>
            </span>
            <span className="font-extrabold text-emerald-400">{path.avgSalary}</span>
          </div>
          
          <Link 
            to="/courses"
            className={`w-full text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center space-x-2 shadow-lg transition-all duration-205 ${colors.btn}`}
          >
            <span>Explore Pathway</span>
            <FaArrowRight className="text-xs animate-pulse" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
