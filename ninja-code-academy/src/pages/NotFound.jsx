import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaExclamationTriangle, FaHome } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow pt-40 pb-24 flex items-center justify-center">
        <div className="max-w-md w-full px-4 text-center space-y-6">
          <div className="w-16 h-16 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto text-brand-orange border border-brand-orange/20 animate-bounce">
            <FaExclamationTriangle className="text-2xl" />
          </div>
          
          <h1 className="text-5xl font-black text-white">404</h1>
          <h2 className="text-xl font-bold text-slate-205">Page Not Found</h2>
          <p className="text-slate-500 text-xs sm:text-sm font-light leading-relaxed">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>

          <Link
            to="/"
            className="inline-flex items-center space-x-2 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold px-6 py-3 rounded-xl text-xs shadow-lg transition-all duration-200"
          >
            <FaHome />
            <span>Return to Academy Home</span>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
