import React from 'react';
import { FaSearch } from 'react-icons/fa';

export default function SearchBar({ value, onChange, placeholder = "Search for courses, technologies, mentors..." }) {
  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <FaSearch className="text-slate-500 text-sm sm:text-base" />
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-brand-dark-card border border-brand-dark-border focus:border-brand-orange/50 text-white rounded-2xl pl-11 pr-5 py-3.5 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-500 transition-all duration-200 shadow-lg shadow-black/20"
      />
    </div>
  );
}
