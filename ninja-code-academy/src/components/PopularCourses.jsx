import React, { useState } from 'react';
import { coursesData, categories } from '../data/coursesData';
import { FaStar, FaClock, FaBookReader, FaChevronRight, FaTerminal, FaLaptopCode, FaBrain, FaDatabase, FaLayerGroup } from 'react-icons/fa';

export default function PopularCourses() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses = activeCategory === "All"
    ? coursesData
    : coursesData.filter(course => course.category === activeCategory);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "DSA": return <FaTerminal className="text-white text-xl" />;
      case "Web Dev": return <FaLaptopCode className="text-white text-xl" />;
      case "Data Science": return <FaBrain className="text-white text-xl" />;
      case "Advanced": return <FaDatabase className="text-white text-xl" />;
      default: return <FaLayerGroup className="text-white text-xl" />;
    }
  };

  return (
    <section id="courses" className="relative py-24 bg-brand-dark overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-brand-orange/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Explore Courses
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Build Skills in High-Demand Technologies
          </p>
          <p className="text-slate-400 text-sm sm:text-base font-light">
            Choose from our top-rated career tracks. Learn online with active mentor guidance, live interactive sessions, and rich coding labs.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                activeCategory === category
                  ? 'bg-brand-orange text-white border-brand-orange shadow-lg shadow-brand-orange/15 scale-105'
                  : 'bg-brand-dark-card text-slate-400 border-brand-dark-border hover:border-slate-700 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Courses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="relative group rounded-3xl glass-panel border border-white/5 overflow-hidden flex flex-col justify-between h-full transition-all duration-300 hover:border-brand-orange/30 hover:shadow-2xl hover:shadow-brand-orange/5 transform hover:-translate-y-1.5"
            >
              <div>
                {/* Course Header/Image Gradient Mock */}
                <div className={`h-40 bg-gradient-to-br ${course.gradient} p-5 relative flex flex-col justify-between`}>
                  <div className="flex justify-between items-start">
                    <span className="bg-brand-dark/60 backdrop-blur-md text-[10px] text-white px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                      {course.category}
                    </span>
                    {course.popular && (
                      <span className="bg-brand-orange text-white text-[9px] px-2.5 py-1 rounded-full font-extrabold uppercase tracking-widest shadow-md">
                        Best Seller
                      </span>
                    )}
                  </div>
                  
                  {/* Category Tech Icon */}
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/15 shadow-inner">
                    {getCategoryIcon(course.category)}
                  </div>
                </div>

                {/* Course Details */}
                <div className="p-5 space-y-4">
                  <span className="text-[11px] font-semibold text-brand-orange tracking-wide uppercase block">
                    {course.level}
                  </span>
                  <h3 className="font-extrabold text-white text-base leading-snug line-clamp-2 group-hover:text-brand-orange transition-colors duration-200">
                    {course.title}
                  </h3>
                  
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                    <span>By</span>
                    <span className="text-slate-200 font-medium">{course.instructor}</span>
                  </div>

                  {/* Rating & Stats */}
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-brand-dark-border">
                    <div className="flex items-center space-x-1 text-amber-400 font-bold">
                      <FaStar />
                      <span>{course.rating}</span>
                      <span className="text-slate-500 font-normal">({course.reviewsCount})</span>
                    </div>
                    <div className="flex items-center space-x-1 text-slate-400">
                      <FaClock className="text-brand-orange/80" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Features Bullets */}
                  <ul className="space-y-1.5 pt-1">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-[11px] text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mr-2 flex-shrink-0" />
                        <span className="truncate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Price & Buy Action */}
              <div className="p-5 pt-0 mt-auto">
                <div className="flex items-end justify-between pt-4 border-t border-brand-dark-border mb-4">
                  <div>
                    <span className="text-[10px] text-slate-500 line-through block">
                      ₹{course.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-lg font-black text-white">
                      ₹{course.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-extrabold bg-emerald-500/10 px-2 py-0.5 rounded-md">
                    {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                  </span>
                </div>

                <button className="w-full bg-brand-dark-card hover:bg-brand-orange hover:text-white border border-brand-dark-border hover:border-brand-orange text-slate-300 py-3 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center space-x-2 group-hover:bg-brand-orange group-hover:text-white group-hover:border-brand-orange">
                  <span>Enroll in Academy</span>
                  <FaChevronRight className="text-[9px] transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
