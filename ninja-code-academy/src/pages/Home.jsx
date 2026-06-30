import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import Hero from '../components/Hero';
import Companies from '../components/Companies';
import CourseCard from '../components/CourseCard';
import LearningPathCard from '../components/LearningPathCard';
import WhyChooseUs from '../components/WhyChooseUs';
import Statistics from '../components/Statistics';
import TestimonialCard from '../components/TestimonialCard';
import FAQ from '../components/FAQ';
import Newsletter from '../components/Newsletter';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import { coursesData, courseCategories } from '../data/courses';
import { pathsData } from '../data/pathsData';
import { successStories } from '../data/testimonials';

import { FaArrowRight, FaRocket, FaChevronRight } from 'react-icons/fa';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses = activeCategory === "All"
    ? coursesData.slice(0, 8) // Limit to 8 on homepage, user can see all on /courses
    : coursesData.filter(course => course.category === activeCategory).slice(0, 8);

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Hiring Companies Grid */}
        <Companies />

        {/* Popular Courses Section */}
        <section id="courses" className="relative py-24 bg-brand-dark overflow-hidden">
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            {/* Title */}
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                Popular Courses
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Build Skills in High-Demand Technologies
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-light">
                Choose from our top-rated career tracks. Gain active mentor support, build portfolio projects, and prep for technical screens.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12">
              {courseCategories.slice(0, 5).map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                    activeCategory === category
                      ? 'bg-brand-orange text-white border-brand-orange shadow-lg shadow-brand-orange/15 scale-102'
                      : 'bg-brand-dark-card text-slate-400 border-brand-dark-border hover:border-slate-700 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Course Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center">
              <Link 
                to="/courses"
                className="inline-flex items-center space-x-2 bg-brand-dark-card hover:bg-brand-orange hover:text-white border border-brand-dark-border hover:border-brand-orange text-slate-350 px-8 py-3.5 rounded-2xl text-xs font-bold transition-all duration-300 group"
              >
                <span>View All 12 Courses</span>
                <FaChevronRight className="text-[9px] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

          </div>
        </section>

        {/* Learning Paths Roadmap Section */}
        <section id="paths" className="relative py-24 bg-brand-dark-card border-y border-brand-dark-border overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                Career Roadmap
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Curated Career Learning Paths
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-light">
                Follow structured roadmaps designed by industry architects to take you from a hello-world start to job-readiness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pathsData.map((path, idx) => (
                <LearningPathCard key={path.id} path={path} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us features */}
        <WhyChooseUs />

        {/* Statistics Animated Section */}
        <Statistics />

        {/* Success Stories Placement Swiper Slider */}
        <section id="success" className="relative py-24 bg-brand-dark-card border-y border-brand-dark-border overflow-hidden">
          <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-brand-orange/5 rounded-full blur-[120px] pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                Student Success
              </h2>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Alumni Reviews & Job Placements
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-light">
                Graduates from our bootcamps work in product tech organizations worldwide. Read about their career shifts.
              </p>
            </div>

            {/* Swiper slider */}
            <div className="pb-8">
              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={24}
                slidesPerView={1}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                pagination={{ clickable: true, el: '.swiper-custom-pagination' }}
                breakpoints={{
                  640: { slidesPerView: 1 },
                  768: { slidesPerView: 2 },
                  1024: { slidesPerView: 3 }
                }}
                className="w-full"
              >
                {successStories.map((story) => (
                  <SwiperSlide key={story.id} className="h-full">
                    <TestimonialCard story={story} />
                  </SwiperSlide>
                ))}
              </Swiper>
              
              {/* Custom pagination layout container */}
              <div className="swiper-custom-pagination flex justify-center space-x-2 mt-8" />
            </div>

          </div>
        </section>

        {/* FAQ Section */}
        <FAQ />

        {/* Newsletter Section */}
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
