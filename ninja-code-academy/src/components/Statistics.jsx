import React from 'react';
import CountUp from 'react-countup';
import { FaGraduationCap, FaLaptopCode, FaHandshake, FaRegHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Statistics() {
  const stats = [
    {
      id: 1,
      end: 100,
      suffix: "K+",
      label: "Enrolled Students",
      icon: FaGraduationCap,
      color: "text-brand-orange bg-brand-orange/10",
      desc: "Worldwide learner network"
    },
    {
      id: 2,
      end: 150,
      suffix: "+",
      label: "Tech Courses",
      icon: FaLaptopCode,
      color: "text-indigo-400 bg-indigo-500/10",
      desc: "CS core & dev specializations"
    },
    {
      id: 3,
      end: 1200,
      suffix: "+",
      label: "Hiring Partners",
      icon: FaHandshake,
      color: "text-emerald-400 bg-emerald-500/10",
      desc: "Top placement recruiters"
    },
    {
      id: 4,
      end: 95,
      suffix: "%",
      label: "Satisfaction Rate",
      icon: FaRegHeart,
      color: "text-amber-400 bg-amber-500/10",
      desc: "Graduate review average"
    }
  ];

  return (
    <section className="relative py-20 bg-brand-dark overflow-hidden">
      <div className="absolute top-10 right-10 w-72 h-72 bg-indigo-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 sm:p-8 rounded-3xl glass-panel border border-white/5 hover:border-slate-800 flex flex-col items-center text-center transition-all duration-300"
              >
                {/* Icon wrapper */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${stat.color}`}>
                  <Icon className="text-xl sm:text-2xl" />
                </div>

                {/* Animated counter */}
                <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                  <CountUp 
                    end={stat.end} 
                    suffix={stat.suffix} 
                    duration={2.5} 
                    enableScrollSpy={true} 
                    scrollSpyOnce={true}
                  />
                </h3>

                <p className="text-xs sm:text-sm font-bold text-slate-300 mb-1">
                  {stat.label}
                </p>
                <p className="text-[10px] sm:text-xs text-slate-500 font-light">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
