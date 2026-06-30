import React from 'react';
import { companiesList } from '../data/companies.js';
import { motion } from 'framer-motion';

export default function Companies() {
  // Helper to return corporate SVG icons
  const getCompanyLogo = (name) => {
    const cleanName = name.toLowerCase();
    
    if (cleanName.includes("google")) {
      return (
        <svg className="w-5 h-5 text-blue-400 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.354 0-6.077-2.723-6.077-6.077s2.723-6.077 6.077-6.077c1.463 0 2.8.521 3.84 1.385l3.125-3.13C18.995 1.956 15.86 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c5.899 0 10.757-4.249 11.213-9.878V10.285H12.24z"/>
        </svg>
      );
    }
    
    if (cleanName.includes("microsoft")) {
      return (
        <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 23 23" fill="currentColor">
          <path fill="#F25022" d="M0 0h11v11H0z"/>
          <path fill="#7FBA00" d="M12 0h11v11H12z"/>
          <path fill="#00A4EF" d="M0 12h11v11H0z"/>
          <path fill="#FFB900" d="M12 12h11v11H12z"/>
        </svg>
      );
    }

    if (cleanName.includes("amazon")) {
      return (
        <svg className="w-5 h-5 text-amber-500 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.8 14.8c-.8 0-1.5-.4-1.8-1.1-.3-.6-.2-1.4.3-1.9.5-.5 1.3-.7 2.1-.7h1.2v-.4c0-.9-.5-1.4-1.4-1.4-.7 0-1.3.3-1.6.8L8 11.2c.6-.9 1.6-1.4 2.8-1.4 2.1 0 3.3 1.1 3.3 3.1v3.2c0 .4.2.7.5.9v.4h-1.5c-.2-.3-.3-.6-.4-1-.4.7-1.1 1.1-1.9 1.1zm1.2-2.7c-.5 0-.9.1-1.1.3-.2.2-.3.5-.3.8s.1.6.3.7c.2.1.5.2.8.2.5 0 .9-.2 1.1-.5.2-.3.3-.7.3-1.1V14.1h-1.1zm7.2 2.6c-.2.2-.5.3-.8.3h-.5v-.5c.3-.3.5-.7.5-1.1V10c0-.8-.5-1.3-1.4-1.3-.6 0-1.1.2-1.4.7l-.1-.5H14v7.7h1.5v-3.2c0-.9.4-1.4 1.1-1.4.6 0 .9.3.9.9v3.7h1.5z"/>
        </svg>
      );
    }

    if (cleanName.includes("apple")) {
      return (
        <svg className="w-5 h-5 text-slate-205 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.71-1.16 1.85-1.01 2.96 1.11.09 2.24-.55 2.94-1.39z"/>
        </svg>
      );
    }

    if (cleanName.includes("meta")) {
      return (
        <svg className="w-5 h-5 text-blue-500 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16.4 6c-2 0-3.8 1.1-4.8 2.8C10.6 7.1 8.8 6 6.8 6 3.6 6 1 8.6 1 11.8c0 3.2 2.6 5.8 5.8 5.8 2 0 3.8-1.1 4.8-2.8 1 1.7 2.8 2.8 4.8 2.8 3.2 0 5.8-2.6 5.8-5.8C22.2 8.6 19.6 6 16.4 6zm-9.6 9.6c-2.1 0-3.8-1.7-3.8-3.8s1.7-3.8 3.8-3.8 3.8 1.7 3.8 3.8-1.7 3.8-3.8 3.8zm9.6 0c-2.1 0-3.8-1.7-3.8-3.8s1.7-3.8 3.8-3.8 3.8 1.7 3.8 3.8-1.7 3.8-3.8 3.8z"/>
        </svg>
      );
    }

    if (cleanName.includes("spotify")) {
      return (
        <svg className="w-5 h-5 text-emerald-400 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .007c-6.627 0-12 5.371-12 12s5.373 12 12 12c6.627 0 12-5.371 12-12s-5.373-12-12-12zm5.502 17.31c-.221.361-.69.479-1.05.257-2.785-1.705-6.29-2.091-10.419-1.15-.411.096-.821-.161-.918-.574-.096-.412.161-.822.574-.917 4.529-.999 8.398-.562 11.556 1.373.361.222.478.69.257 1.048zm1.47-3.261c-.277.45-.869.599-1.32.32-3.189-1.96-8.049-2.527-11.815-1.385-.506.154-1.04-.136-1.194-.643-.154-.508.136-1.041.644-1.195 4.309-1.307 9.664-.675 13.365 1.6 0 .45-.296.868-.599 1.32-.32.454z"/>
        </svg>
      );
    }

    if (cleanName.includes("netflix")) {
      return (
        <svg className="w-5 h-5 text-red-650 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 0h4v24h-4zM4 0h4v24H4zM8 0h4v24H8z" opacity="0.3"/>
          <path d="M8 0l8 24h-4L4 0z"/>
        </svg>
      );
    }

    if (cleanName.includes("zoom")) {
      return (
        <svg className="w-5 h-5 text-blue-400 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.33 13.11h-6.66v-6.66h6.66v6.66z"/>
        </svg>
      );
    }

    // Default stylized corporate building icon
    return (
      <svg className="w-4 h-4 text-slate-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="4" y="2" width="16" height="20" rx="2" ry="2"/>
        <line x1="9" y1="22" x2="9" y2="16"/>
        <line x1="15" y1="22" x2="15" y2="16"/>
        <line x1="9" y1="16" x2="15" y2="16"/>
        <path d="M8 6h2v2H8V6zm6 0h2v2h-2V6zm-6 4h2v2H8v-2zm6 0h2v2h-2v-2zm-6 4h2v2H8v-2zm6 0h2v2h-2v-2z"/>
      </svg>
    );
  };

  return (
    <section className="relative py-20 bg-brand-dark-card border-y border-brand-dark-border overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Placement Network
          </h2>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Our Graduates Work at Leading Product Tech Firms
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm font-light">
            We partner with over 150+ international technology firms, high-growth startups, and consulting giants to build placement pipelines.
          </p>
        </div>

        {/* Company Grid (30+ logos) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {companiesList.map((company, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 6) * 0.03 }}
              whileHover={{ scale: 1.03 }}
              className="flex items-center space-x-3 justify-center py-4 px-5 rounded-2xl glass-panel border border-white/5 hover:border-brand-orange/20 hover:bg-brand-dark/40 select-none transition-all duration-200 cursor-default"
            >
              {getCompanyLogo(company.name)}
              <span className="text-xs sm:text-sm font-black text-slate-350 tracking-tight group-hover:text-white">
                {company.name}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
