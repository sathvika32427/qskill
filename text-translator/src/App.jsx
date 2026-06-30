import React from 'react';
import Header from './components/Header';
import Translator from './components/Translator';

export default function App() {
  return (
    <div className="relative min-h-screen bg-gradient-to-tr from-slate-50 via-brand-50 to-indigo-50 flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
      {/* Premium Decorative Blobs for Ambient Background Glow */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute -bottom-16 -right-16 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -top-10 right-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>

      {/* Main Core Container */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center py-4">
        <Header />
        <Translator />
      </div>

      {/* Footer Text */}
      <footer className="relative z-10 mt-10 text-center text-xs font-semibold text-gray-400 tracking-wide uppercase">
        🌍 Built with React &bull; Tailwind CSS &bull; RapidAPI
      </footer>
    </div>
  );
}
