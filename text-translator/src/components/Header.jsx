import React from 'react';
import { Languages } from 'lucide-react';

export default function Header() {
  return (
    <div className="text-center mb-8 animate-fade-in">
      <div className="inline-flex items-center gap-3 px-4 py-2 bg-brand-50 border border-brand-100 rounded-full text-brand-600 font-semibold text-sm mb-4 shadow-sm hover:scale-105 transition-all">
        <Languages size={16} className="animate-pulse" />
        <span>Instant Translation Hub</span>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
        <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 bg-clip-text text-transparent">
          🌍 Text Translator
        </span>
      </h1>
      
      <p className="text-gray-500 text-base max-w-md mx-auto leading-relaxed">
        Translate English phrases and texts to local or international languages instantly powered by Neural Machine Translation.
      </p>
    </div>
  );
}
