import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-100 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-500/10 rounded-full filter blur-3xl animate-blob pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-3xl animate-blob animation-delay-2000 pointer-events-none" />

      {/* Navigation */}
      <Navbar />

      {/* Main Pages Content Area */}
      <main className="flex-grow pt-16 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
