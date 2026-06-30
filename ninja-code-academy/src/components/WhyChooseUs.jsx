import React from 'react';
import { FaUserTie, FaProjectDiagram, FaAward, FaBriefcase, FaKey, FaComments, FaCode, FaGamepad } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      title: "Industry Mentors",
      desc: "Learn directly from senior SDEs and tech architects who work at Microsoft, Amazon, Adobe, and Google.",
      icon: FaUserTie,
      color: "text-brand-orange bg-brand-orange/10 border-brand-orange/20"
    },
    {
      id: 2,
      title: "Real Projects",
      desc: "Construct industry-grade apps (e-commerce databases, neural networks) to display on your developer CV.",
      icon: FaProjectDiagram,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
    },
    {
      id: 3,
      title: "Verified Certificates",
      desc: "Earn completion and excellence badges recognized by top recruiters during engineering screenings.",
      icon: FaAward,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    },
    {
      id: 4,
      title: "Placement Assistance",
      desc: "Dedicated placement cell organizing resume critiques, recruiter referrals, and direct career drives.",
      icon: FaBriefcase,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20"
    },
    {
      id: 5,
      title: "Lifetime Dashboard Access",
      desc: "Review course syllabus, video materials, code compilers, and Slack communities at any time in the future.",
      icon: FaKey,
      color: "text-rose-400 bg-rose-500/10 border-rose-500/20"
    },
    {
      id: 6,
      title: "Tech Mock Interviews",
      desc: "Hone coding test behaviors and speech with technical developers working in tier-1 product corporations.",
      icon: FaComments,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/20"
    },
    {
      id: 7,
      title: "Weekly Coding Contests",
      desc: "Participate in competitive code-offs, climb leaderboards, and win exclusive academy hoodies or scholarships.",
      icon: FaGamepad,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20"
    },
    {
      id: 8,
      title: "Interactive Code Labs",
      desc: "Solve 2000+ programming assignments directly in our high-performance, browser-integrated sandbox IDE.",
      icon: FaCode,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
    }
  ];

  return (
    <section id="why-us" className="relative py-24 bg-brand-dark-card border-y border-brand-dark-border overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Academy Benefits
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            An Ecosystem Engineered for Developers
          </h3>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            We provide a structured ecosystem that helps developers master logic, build systems, and prepare for interviews.
          </p>
        </div>

        {/* Feature grid (8 cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 rounded-3xl glass-panel border border-white/5 hover:border-indigo-500/25 transition-all duration-300 group flex flex-col items-start"
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border mb-6 transition-transform duration-300 group-hover:scale-105 ${feature.color}`}>
                  <Icon className="text-lg" />
                </div>
                <h4 className="text-base font-extrabold text-white mb-2 group-hover:text-brand-orange transition-colors duration-200">
                  {feature.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
