import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaMicrosoft, FaGoogle } from 'react-icons/fa';

export default function MentorCard({ mentor }) {
  const getCompanyIcon = (company) => {
    if (company.toLowerCase().includes("microsoft")) return <FaMicrosoft className="text-blue-400" />;
    if (company.toLowerCase().includes("google")) return <FaGoogle className="text-blue-400" />;
    return <FaBriefcase className="text-brand-orange" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-5 rounded-3xl glass-panel border border-white/5 overflow-hidden flex flex-col items-center text-center group hover:border-brand-orange/20 transition-all duration-300"
    >
      {/* Mentor Photo */}
      <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-brand-orange/30 group-hover:scale-105 transition-transform duration-300">
        <img
          src={mentor.avatar}
          alt={mentor.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <h4 className="text-base font-extrabold text-white mb-1 group-hover:text-brand-orange transition-colors duration-200">
        {mentor.name}
      </h4>
      
      <p className="text-[11px] text-brand-orange font-bold uppercase tracking-wider mb-3">
        {mentor.experience} Exp
      </p>

      <p className="text-xs text-slate-400 font-light leading-relaxed mb-4 max-w-[200px] h-8 line-clamp-2">
        {mentor.specialization}
      </p>

      {/* Company Tag */}
      <div className="flex items-center space-x-2 bg-brand-dark/50 border border-brand-dark-border py-1.5 px-4 rounded-xl text-xs text-slate-300 font-semibold mt-auto">
        {getCompanyIcon(mentor.company)}
        <span>{mentor.company}</span>
      </div>
    </motion.div>
  );
}
