import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex-grow flex items-center justify-center p-6 bg-gradient-to-tr from-slate-950 via-slate-900 to-rose-955">
      <div className="max-w-md w-full text-center space-y-6 animate-slide-up">
        {/* Visual 404 Emblem */}
        <div className="relative inline-flex items-center justify-center p-6 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-3xl mb-2">
          <HelpCircle className="w-12 h-12 text-rose-400 animate-bounce" />
          <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg">
            404
          </span>
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-white">⚠️ Page Not Found</h1>
          <p className="text-slate-400 text-sm max-w-xs mx-auto">
            The URL path you entered does not match any route defined in our application tree configuration.
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl text-xs transition-colors bg-slate-800/40"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>

          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition-colors shadow-md shadow-rose-600/25"
          >
            <Home className="w-4 h-4" />
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
