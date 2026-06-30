import React, { useState } from 'react';
import { faqData } from '../data/faq';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [activeId, setActiveId] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "General", "Doubt Support", "Placements", "Payments"];

  const filteredFaqs = activeCategory === "All"
    ? faqData
    : faqData.filter(faq => faq.category === activeCategory);

  const toggleAccordion = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-24 bg-brand-dark overflow-hidden">
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Course Help
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm font-light">
            Got queries? Find answers to topics on doubt support, curriculum schedules, refund terms, and placements.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveId(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-brand-orange text-white border-brand-orange shadow-md'
                  : 'bg-brand-dark-card text-slate-400 border-brand-dark-border hover:border-slate-800 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = activeId === faq.id;
            return (
              <div 
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen 
                    ? 'bg-brand-dark-card border-brand-orange/30 shadow-lg' 
                    : 'bg-brand-dark-card/50 border-white/5 hover:border-slate-800'
                }`}
              >
                {/* Trigger Button */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <FaQuestionCircle className={`text-base flex-shrink-0 transition-colors duration-250 ${
                      isOpen ? 'text-brand-orange' : 'text-slate-500'
                    }`} />
                    <span className="text-xs sm:text-sm md:text-base font-bold text-slate-200">
                      {faq.question}
                    </span>
                  </div>
                  <FaChevronDown className={`text-xs text-slate-400 flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-brand-orange' : ''
                  }`} />
                </button>

                {/* Animated Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 pt-0 text-xs sm:text-sm text-slate-400 leading-relaxed font-light border-t border-brand-dark-border/40">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
