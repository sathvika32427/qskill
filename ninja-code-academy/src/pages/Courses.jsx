import React, { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import CourseCard from '../components/CourseCard';
import { coursesData, courseCategories } from '../data/courses';
import { motion, AnimatePresence } from 'framer-motion';

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCourses = useMemo(() => {
    return coursesData.filter((course) => {
      const matchesCategory = activeCategory === "All" || course.category === activeCategory;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            course.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Explore Our Tech Bootcamp Catalog
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Filter through our top professional specializations. Learn with 1-on-1 assistance and build production-quality repositories.
            </p>
          </div>

          {/* Search bar widget */}
          <div className="mb-10">
            <SearchBar 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by course name, language, or instructor (e.g. Node, Java, Siddharth)..."
            />
          </div>

          {/* Categories select tabs */}
          <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-2.5 mb-10">
            {courseCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border ${
                  activeCategory === category
                    ? 'bg-brand-orange text-white border-brand-orange shadow-md'
                    : 'bg-brand-dark-card text-slate-400 border-brand-dark-border hover:border-slate-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Filter Result Counter */}
          <div className="text-slate-400 text-xs sm:text-sm font-light mb-6 flex justify-between items-center px-2">
            <span>Showing <strong>{filteredCourses.length}</strong> courses</span>
            {searchQuery || activeCategory !== "All" ? (
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="text-brand-orange hover:text-brand-orange-hover font-semibold text-xs transition-colors"
              >
                Reset Filters
              </button>
            ) : null}
          </div>

          {/* Courses grid */}
          <AnimatePresence mode="popLayout">
            {filteredCourses.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 rounded-3xl glass-panel border border-white/5 space-y-4"
              >
                <div className="text-slate-500 text-4xl">🔍</div>
                <h3 className="text-lg font-bold text-white">No courses match your query</h3>
                <p className="text-slate-400 text-xs font-light max-w-sm mx-auto">
                  Try adjusting your search criteria, checking the spelling, or switching categories to find what you need.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </main>

      <Footer />
    </div>
  );
}
