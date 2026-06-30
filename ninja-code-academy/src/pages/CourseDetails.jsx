import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { coursesData } from '../data/courses';
import { FaStar, FaClock, FaFolderOpen, FaArrowLeft, FaCheck, FaAward, FaCalendarCheck, FaGraduationCap } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function CourseDetails() {
  const { id } = useParams();
  const [enrolled, setEnrolled] = useState(false);
  
  // Locate the course
  const course = coursesData.find((item) => item.id === parseInt(id));

  if (!course) {
    return (
      <div className="min-h-screen bg-brand-dark flex flex-col justify-between">
        <Navbar />
        <div className="flex-grow pt-40 pb-20 text-center space-y-4">
          <h2 className="text-2xl font-bold text-white">Course Not Found</h2>
          <p className="text-slate-400">The requested course does not exist in our directory.</p>
          <Link to="/courses" className="inline-block bg-brand-orange text-white px-6 py-2 rounded-xl text-sm font-semibold">
            Back to Courses
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleEnroll = () => {
    setEnrolled(true);
  };

  const discountPercent = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button */}
          <Link to="/courses" className="inline-flex items-center space-x-2 text-slate-450 hover:text-white text-xs font-semibold mb-8 group">
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform duration-200" />
            <span>Back to All Courses</span>
          </Link>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Side: Course Info */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Main Banner Header */}
              <div className="space-y-4">
                <span className="bg-brand-orange/15 text-brand-orange text-[10px] font-extrabold px-3 py-1.5 rounded-full border border-brand-orange/25 uppercase tracking-wider">
                  {course.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                  {course.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <div className="flex items-center space-x-1 text-amber-400 font-bold">
                    <FaStar />
                    <span>{course.rating}</span>
                    <span className="text-slate-500 font-normal">/ 5.0</span>
                  </div>
                  <span>•</span>
                  <span>{course.studentsCount} Students Enrolled</span>
                  <span>•</span>
                  <span>Level: <strong>{course.level}</strong></span>
                </div>
              </div>

              {/* Course Image */}
              <div className="h-64 sm:h-96 rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative">
                <img 
                  src={course.image} 
                  alt={course.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent pointer-events-none" />
              </div>

              {/* Description */}
              <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 space-y-4">
                <h2 className="text-lg font-black text-white">Course Overview</h2>
                <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
                  {course.description}
                </p>
              </div>

              {/* Curriculum modules */}
              <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 space-y-6">
                <h2 className="text-lg font-black text-white">Course Syllabus</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.curriculum.map((topic, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start space-x-3 bg-brand-dark/40 border border-brand-dark-border p-4 rounded-2xl"
                    >
                      <div className="w-6 h-6 rounded-lg bg-brand-orange/10 flex items-center justify-center text-[10px] font-bold text-brand-orange flex-shrink-0 border border-brand-orange/20">
                        {idx + 1}
                      </div>
                      <span className="text-xs sm:text-sm text-slate-350 font-medium leading-normal">
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects built */}
              {course.projectsList && (
                <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 space-y-6">
                  <h2 className="text-lg font-black text-white">Featured Projects You'll Build</h2>
                  <div className="space-y-4">
                    {course.projectsList.map((project, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center space-x-4 bg-brand-dark/30 border border-brand-dark-border p-4 rounded-2xl"
                      >
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 flex-shrink-0">
                          <FaFolderOpen className="text-lg" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                            {project.split(":")[0]}
                          </h4>
                          <p className="text-[10px] sm:text-xs text-slate-400 font-light mt-0.5">
                            {project.split(":")[1] || "Interactive deployment dashboard application."}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Instructor widget */}
              <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 space-y-6">
                <h2 className="text-lg font-black text-white">Your Technical Mentor</h2>
                <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
                  <img 
                    src={course.instructorImage} 
                    alt={course.instructor} 
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-brand-orange/30 shadow-md shadow-brand-orange/5"
                  />
                  <div className="space-y-2">
                    <h3 className="text-base font-extrabold text-white leading-none">
                      {course.instructor}
                    </h3>
                    <p className="text-xs text-brand-orange font-bold">
                      {course.instructorRole}
                    </p>
                    <p className="text-xs text-slate-400 font-light leading-relaxed max-w-xl">
                      Varun has mentored over 25,000 students worldwide. With extensive engineering systems expertise, his courses focus on practical architecture patterns rather than plain definitions.
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Side: Sticky Checkout Box */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 shadow-2xl relative overflow-hidden border-glow">
                
                {/* Visual Highlights */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-[40px] pointer-events-none" />

                <div className="space-y-6">
                  {/* Pricing */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-black text-white">
                        ₹{course.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-500 line-through">
                        ₹{course.originalPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        {discountPercent}% OFF
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500">
                      Standard tax calculations applied at checkout
                    </p>
                  </div>

                  {/* Actions */}
                  {enrolled ? (
                    <motion.div 
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl flex items-center justify-center space-x-2.5 text-emerald-400"
                    >
                      <FaCheck className="text-lg flex-shrink-0 animate-bounce" />
                      <span className="text-xs font-bold">Enrolled! Redirecting to Dashboard...</span>
                    </motion.div>
                  ) : (
                    <button
                      onClick={handleEnroll}
                      className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-4 rounded-2xl text-xs sm:text-sm shadow-xl shadow-brand-orange/15 transition-all duration-200 flex items-center justify-center space-x-2 border border-brand-orange/40"
                    >
                      <FaGraduationCap className="text-base" />
                      <span>Enroll in Course</span>
                    </button>
                  )}

                  {/* Program values */}
                  <div className="space-y-3.5 pt-4 border-t border-brand-dark-border">
                    <div className="flex items-center space-x-3 text-xs text-slate-300">
                      <FaClock className="text-brand-orange/85 flex-shrink-0" />
                      <span>Course Duration: <strong>{course.duration}</strong></span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-slate-300">
                      <FaFolderOpen className="text-indigo-400 flex-shrink-0" />
                      <span>Practical Work: <strong>{course.projectsCount}</strong></span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-slate-300">
                      <FaAward className="text-emerald-400 flex-shrink-0" />
                      <span>Certification: <strong>Verified completion certificate</strong></span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-slate-300">
                      <FaCalendarCheck className="text-amber-400 flex-shrink-0" />
                      <span>Access: <strong>Lifetime syllabus access</strong></span>
                    </div>
                  </div>

                  {/* Direct Contact info */}
                  <div className="pt-2 text-center">
                    <Link to="/contact" className="text-[10px] sm:text-xs font-semibold text-slate-450 hover:text-white transition-colors duration-150">
                      Have questions? Speak with a counselor
                    </Link>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
