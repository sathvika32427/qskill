import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPlay, FaRegCompass, FaCode, FaCheckCircle, FaStar, FaProjectDiagram } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 mesh-gradient overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none animate-pulse-subtle" />
      <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/20 px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold text-brand-orange uppercase tracking-widest"
            >
              <FaStar className="animate-spin" style={{ animationDuration: '3s' }} />
              <span>India's Leading Tech Coding Academy</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight"
            >
              Code. Solve. Land Your <br />
              <span className="bg-gradient-to-r from-brand-orange to-amber-400 bg-clip-text text-transparent text-glow">
                Dream Tech Offer.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              Learn industry-grade algorithms, full stack engineering, and AI models from elite architects who work at tech giants. Get 1:1 doubt support and direct placements.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link 
                to="/courses" 
                className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-brand-orange/20 hover:shadow-brand-orange/30 transform hover:-translate-y-0.5 transition-all duration-200 text-center flex items-center justify-center space-x-2 group border border-brand-orange/40"
              >
                <FaRegCompass className="text-sm group-hover:rotate-45 transition-transform duration-200" />
                <span>Explore Courses</span>
              </Link>
              <a 
                href="https://www.youtube.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto glass-panel hover:bg-white/10 text-white font-bold px-8 py-4 rounded-2xl border border-white/10 hover:border-white/20 transform hover:-translate-y-0.5 transition-all duration-200 text-center flex items-center justify-center space-x-2"
              >
                <FaPlay className="text-[10px] text-brand-orange" />
                <span>Watch Demo Class</span>
              </a>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0"
            >
              <div className="flex items-center space-x-2 text-slate-300 text-xs sm:text-sm">
                <FaCheckCircle className="text-brand-orange flex-shrink-0" />
                <span>1:1 Active TA Support</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300 text-xs sm:text-sm">
                <FaCheckCircle className="text-indigo-400 flex-shrink-0" />
                <span>Direct Placements</span>
              </div>
              <div className="hidden sm:flex items-center space-x-2 text-slate-300 text-xs sm:text-sm">
                <FaCheckCircle className="text-emerald-400 flex-shrink-0" />
                <span>2000+ Online Labs</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Modern Graphic + Floating interactive elements */}
          <div className="lg:col-span-5 relative w-full max-w-lg mx-auto lg:max-w-none">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden glass-panel p-4 border border-white/5 border-glow shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80"
                alt="Programming Student illustration"
                loading="lazy"
                className="w-full h-auto object-cover rounded-2xl shadow-lg border border-white/5"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent pointer-events-none" />

              {/* Floating Cards (Framer Motion) */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass-panel rounded-2xl p-3 border border-brand-orange/20 flex items-center space-x-3 shadow-xl"
              >
                <div className="w-8 h-8 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <FaCode className="text-sm" />
                </div>
                <div>
                  <div className="text-[9px] text-slate-400 font-bold uppercase">TA Help</div>
                  <div className="text-[11px] font-black text-white">Doubt Solved (12m)</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-4 -left-4 bg-brand-dark-card/90 backdrop-blur-md rounded-2xl p-4 border border-indigo-500/20 flex items-center space-x-3.5 shadow-xl"
              >
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <FaProjectDiagram className="text-sm" />
                </div>
                <div>
                  <div className="text-[10px] font-extrabold text-white">Full Stack Builder</div>
                  <div className="text-[9px] text-slate-400">Deploying container to AWS...</div>
                </div>
              </motion.div>

              <motion.div
                animate={{ scale: [1, 1.03, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute -bottom-4 -right-2 glass-panel rounded-2xl p-3 border border-emerald-500/20 flex items-center space-x-3.5 shadow-xl"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                  1,200+ Placed Today
                </span>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
