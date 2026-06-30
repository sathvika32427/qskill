import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Statistics from '../components/Statistics';
import MentorCard from '../components/MentorCard';
import WhyChooseUs from '../components/WhyChooseUs';
import { mentorsData } from '../data/testimonials';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          
          {/* History/Vision Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                Empowering the Next Generation of <br />
                <span className="bg-gradient-to-r from-brand-orange to-amber-400 bg-clip-text text-transparent text-glow">
                  Software Leaders.
                </span>
              </h1>
              
              <p className="text-slate-400 text-xs sm:text-sm md:text-base font-light leading-relaxed">
                Founded in 2021, Ninja Code Academy was created to address the growing divide between university theory and the actual practical competencies demanded by modern technology firms. 
              </p>
              
              <p className="text-slate-400 text-xs sm:text-sm md:text-base font-light leading-relaxed">
                We believe programming is best learned by actively writing code. Our hybrid learning architecture blends structured curriculum tracks, interactive browser compilers, and live 1-on-1 assistance with software engineers from the world's leading brands.
              </p>
            </div>

            {/* Illustration/Workspace from Unsplash */}
            <div className="lg:col-span-5 relative w-full max-w-md mx-auto">
              <div className="rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative group">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80"
                  alt="Tech team working on systems layout"
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/20 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>

          {/* Re-use Statistics counter section */}
          <div>
            <div className="text-center mb-8">
              <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">Our Milestones</h2>
              <p className="text-2xl font-extrabold text-white tracking-tight">Numbers that Reflect Our Commitment</p>
            </div>
            <Statistics />
          </div>

          {/* Mentors Grid Section */}
          <div className="space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                Our Mentors
              </h2>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Learn from Technical Experts
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-light">
                Our teachers are engineering architects and tech designers who work at companies like Microsoft, Google, Adobe, and Netflix.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mentorsData.map((mentor) => (
                <MentorCard key={mentor.id} mentor={mentor} />
              ))}
            </div>
          </div>

          {/* Why Choose Us benefits list */}
          <WhyChooseUs />

        </div>
      </main>

      <Footer />
    </div>
  );
}
