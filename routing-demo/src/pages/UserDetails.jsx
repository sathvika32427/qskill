import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, ArrowLeft, LayoutDashboard, Calendar, Mail, Phone } from 'lucide-react';

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock metadata list corresponding to dynamic ID
  const mockNames = {
    '101': { name: 'Alice Smith', email: 'alice@viterouter.io', phone: '+1 (555) 019-2831' },
    '202': { name: 'Bob Johnson', email: 'bob@viterouter.io', phone: '+1 (555) 014-9874' },
    '303': { name: 'Charlie Brown', email: 'charlie@viterouter.io', phone: '+1 (555) 017-4569' }
  };

  const user = mockNames[id] || { name: 'Unknown User', email: 'n/a', phone: 'n/a' };

  return (
    <div className="flex-grow flex items-center justify-center p-6 md:p-12 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900">
      <div className="max-w-md w-full text-center space-y-6 animate-slide-up">
        {/* Page Icon Banner */}
        <div className="inline-flex items-center justify-center p-4 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-3xl mb-2">
          <User className="w-8 h-8" />
        </div>

        {/* Heading */}
        <div>
          <h1 className="text-3xl font-extrabold text-white">👤 User Details</h1>
          <p className="text-slate-400 text-xs mt-1">Reading state variables dynamically from route parameters.</p>
        </div>

        {/* User Card */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 shadow-2xl backdrop-blur-md text-left space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dynamic Parameter Output</span>
            <span className="text-xs font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md font-mono">
              User ID: {id}
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-extrabold text-white">{user.name}</h3>
            
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-indigo-400" />
                <span>{user.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-400" />
                <span>Session Active since 2026-06-29</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl text-xs transition-colors bg-slate-800/40"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>

          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs transition-colors shadow-md shadow-indigo-600/25"
          >
            <LayoutDashboard className="w-4 h-4" />
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
