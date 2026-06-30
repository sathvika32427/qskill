import React from 'react';
import { Info, HelpCircle, Layers, Cpu } from 'lucide-react';

export default function About() {
  const cards = [
    { icon: <Layers className="w-6 h-6 text-brand-400" />, title: 'Vite Bundler', text: 'Scaffolds components dynamically with instant Hot Module Replacement (HMR).' },
    { icon: <Cpu className="w-6 h-6 text-indigo-400" />, title: 'React Router v7', text: 'Handles history states on client-side client stacks seamlessly.' },
    { icon: <HelpCircle className="w-6 h-6 text-fuchsia-400" />, title: 'Fully Declarative', text: 'Define routing paths cleanly in nested elements using React code blocks.' }
  ];

  return (
    <div className="flex-grow flex items-center justify-center p-6 md:p-12 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      <div className="max-w-4xl w-full text-center space-y-8 animate-slide-up">
        {/* Page Icon Banner */}
        <div className="inline-flex items-center justify-center p-4 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-3xl mb-2">
          <Info className="w-8 h-8" />
        </div>

        {/* Heading */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            ℹ️ About the <span className="bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">Application</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto font-medium">
            This module serves to highlight client-side router architecture. Dynamic view routing enables clean, instant page transitions without re-fetching core documents from a web server.
          </p>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-4">
          {cards.map((c, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-indigo-500/20 hover:bg-white/10 transition-all duration-300 shadow-md">
              <div className="mb-3">{c.icon}</div>
              <h3 className="text-base font-bold text-white mb-2">{c.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
