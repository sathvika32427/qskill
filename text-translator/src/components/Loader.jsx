import React from 'react';

export default function Loader({ message = "Translating text..." }) {
  return (
    <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 rounded-2xl z-10 animate-fade-in">
      <div className="relative flex items-center justify-center">
        {/* Outer pulsing ring */}
        <div className="absolute w-12 h-12 border-4 border-brand-100 rounded-full animate-ping opacity-75"></div>
        {/* Spinning indicator */}
        <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
      <span className="text-sm font-semibold text-brand-700 animate-pulse">{message}</span>
    </div>
  );
}
