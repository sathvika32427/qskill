import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, ArrowRight, UserCheck, ShieldCheck } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const mockUsers = [
    { id: 101, name: 'Alice Smith', role: 'Administrator' },
    { id: 202, name: 'Bob Johnson', role: 'Developer' },
    { id: 303, name: 'Charlie Brown', role: 'Designer' },
  ];

  return (
    <div className="flex-grow flex items-center justify-center p-6 md:p-12 bg-gradient-to-tr from-slate-900 via-slate-800 to-indigo-950">
      <div className="max-w-3xl w-full text-center space-y-8 animate-slide-up">
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-bold uppercase tracking-wider mx-auto">
          <Sparkles className="w-4.5 h-4.5 text-brand-400 animate-pulse" />
          Client-Side Router Demonstration
        </div>

        {/* Hero Headline */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            🏡 Welcome to the <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">Home Page</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto font-medium leading-relaxed">
            This demo showcases lightning-fast page transition client-side routing. Navigation is entirely handled in-browser, eliminating full page reloads.
          </p>
        </div>

        {/* Interactive Cards - Route Demos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {/* Programmatic Navigation Card */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-500/20 transition-all duration-300 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck className="w-5 h-5 text-brand-400" />
                <h3 className="text-base font-bold text-white">Programmatic Routing</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Use the custom navigation handler to jump directly to the user dashboard using the `useNavigate` hook.
              </p>
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl text-xs transition-colors self-start shadow-md shadow-brand-600/15"
            >
              Go to Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Parameterized Navigation Card */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-500/20 transition-all duration-300 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <UserCheck className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-bold text-white">Dynamic Parameter Routing</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                Select any user profile below to render components dynamically matching parameter IDs via `useParams()`.
              </p>
            </div>
            
            <div className="space-y-2 mt-2">
              {mockUsers.map((u) => (
                <Link
                  key={u.id}
                  to={`/users/${u.id}`}
                  className="flex items-center justify-between p-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs transition-all border border-transparent hover:border-white/10"
                >
                  <span className="font-semibold text-slate-300">{u.name}</span>
                  <span className="font-mono text-indigo-400 hover:underline">ID: {u.id} →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
