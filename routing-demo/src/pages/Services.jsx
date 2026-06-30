import React from 'react';
import { Sparkles, Route, RefreshCcw, Laptop } from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      icon: <Route className="w-8 h-8 text-brand-400" />,
      title: 'Nested Route Trees',
      desc: 'Inject layout routers under shared path states like /dashboard/settings cleanly.'
    },
    {
      icon: <RefreshCcw className="w-8 h-8 text-indigo-400" />,
      title: 'Dynamic State Updates',
      desc: 'Link views and layouts together, updating only individual view nodes upon path modifications.'
    },
    {
      icon: <Laptop className="w-8 h-8 text-fuchsia-400" />,
      title: 'Responsive Outlines',
      desc: 'Mobile-first navigation controls ensure routing remains clean and operable on tiny views.'
    }
  ];

  return (
    <div className="flex-grow flex items-center justify-center p-6 md:p-12 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900">
      <div className="max-w-5xl w-full text-center space-y-8 animate-slide-up">
        {/* Page Icon Banner */}
        <div className="inline-flex items-center justify-center p-4 bg-brand-500/10 border border-brand-500/20 text-brand-400 rounded-3xl mb-2">
          <Sparkles className="w-8 h-8" />
        </div>

        {/* Heading */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            💼 Our Custom <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">Router Services</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto font-medium">
            Explore routing methods integrated within our web dashboard templates to streamline your application navigation workflow.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-4">
          {servicesList.map((s, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-500/20 transition-all duration-300 hover:scale-102 hover:shadow-lg hover:shadow-brand-500/5">
              <div className="mb-4 bg-slate-800/80 p-3 w-fit rounded-xl border border-white/10">{s.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
