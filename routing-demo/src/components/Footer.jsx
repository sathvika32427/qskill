import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 border-t border-white/5 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-xs md:text-sm text-slate-500 font-semibold uppercase tracking-wider">
          © {new Date().getFullYear()} React Client-Side Routing Explorer. Built with React & Vite.
        </p>
      </div>
    </footer>
  );
}
