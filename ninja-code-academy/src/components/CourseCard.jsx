import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaClock, FaFolderOpen, FaArrowRight } from 'react-icons/fa';

export default function CourseCard({ course }) {
  const discountPercent = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="relative flex flex-col justify-between h-full rounded-3xl glass-panel border border-white/5 overflow-hidden group hover:border-brand-orange/30 hover:shadow-2xl hover:shadow-brand-orange/5"
    >
      <div>
        {/* Banner Image */}
        <div className="h-44 overflow-hidden relative">
          <img
            src={course.image}
            alt={course.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Gradients overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-80" />
          
          {/* Top badges */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
            <span className="bg-brand-dark/70 backdrop-blur-md text-[10px] text-white px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
              {course.category}
            </span>
            {course.badge && (
              <span className="bg-brand-orange text-white text-[9px] px-2.5 py-1 rounded-full font-extrabold uppercase tracking-widest shadow-md">
                {course.badge}
              </span>
            )}
          </div>

          <div className="absolute bottom-3 left-4 text-[10px] font-bold text-brand-orange uppercase tracking-wide">
            {course.level}
          </div>
        </div>

        {/* Content details */}
        <div className="p-5 space-y-3.5">
          <h3 className="font-extrabold text-white text-base leading-snug line-clamp-2 group-hover:text-brand-orange transition-colors duration-250">
            {course.title}
          </h3>

          <div className="flex items-center space-x-2 text-xs text-slate-400">
            <img 
              src={course.instructorImage} 
              alt={course.instructor} 
              className="w-5 h-5 rounded-full object-cover" 
            />
            <span>By <span className="text-slate-200 font-medium">{course.instructor}</span></span>
          </div>

          {/* Stats details */}
          <div className="flex items-center justify-between text-xs pt-1 border-t border-brand-dark-border text-slate-400">
            <div className="flex items-center space-x-1">
              <FaClock className="text-brand-orange/80" />
              <span>{course.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <FaFolderOpen className="text-indigo-400" />
              <span>{course.projectsCount}</span>
            </div>
          </div>

          {/* Ratings & enrollment */}
          <div className="flex items-center justify-between text-xs pt-0.5">
            <div className="flex items-center space-x-1 text-amber-400 font-bold">
              <FaStar />
              <span>{course.rating}</span>
            </div>
            <div className="text-slate-500 font-light">
              <span>{course.studentsCount} students</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing & CTA */}
      <div className="p-5 pt-0 mt-auto">
        <div className="flex items-end justify-between pt-3 border-t border-brand-dark-border mb-4">
          <div>
            <span className="text-[10px] text-slate-500 line-through block">
              ₹{course.originalPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-lg font-black text-white">
              ₹{course.price.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="text-[10px] text-emerald-400 font-extrabold bg-emerald-500/10 px-2 py-0.5 rounded-md">
            {discountPercent}% OFF
          </span>
        </div>

        <Link
          to={`/course/${course.id}`}
          className="w-full bg-brand-dark-card hover:bg-brand-orange hover:text-white border border-brand-dark-border hover:border-brand-orange text-slate-300 py-3.5 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center space-x-2 group-hover:bg-brand-orange group-hover:text-white group-hover:border-brand-orange"
        >
          <span>View Curriculum</span>
          <FaArrowRight className="text-[9px] transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}
