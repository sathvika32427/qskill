import React from 'react';
import { User, Shield, Key } from 'lucide-react';

export default function Profile() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="text-xl font-bold text-white mb-1">👤 Profile Settings</h3>
        <p className="text-xs text-slate-400">Update your account credentials and system identity credentials.</p>
      </div>

      <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
        <div className="flex items-center gap-4 pb-4 border-b border-white/5">
          <div className="w-12 h-12 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Administrator</h4>
            <span className="text-[10px] text-slate-400 font-mono">admin@viterouter.io</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
              <Shield className="w-4 h-4" /> Role Privileges
            </div>
            <p className="text-[11px] text-slate-400">Full control over view hierarchies, path layouts, and redirection structures.</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
              <Key className="w-4 h-4" /> Session Access
            </div>
            <p className="text-[11px] text-slate-400">Authenticated via JWT tokens. Auto refresh keys generated in background sessions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
