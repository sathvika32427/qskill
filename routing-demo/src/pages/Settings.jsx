import React from 'react';
import { ToggleLeft, Bell, Globe, Sparkles } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="text-xl font-bold text-white mb-1">⚙️ App Settings</h3>
        <p className="text-xs text-slate-400">Configure global behavior and notifications for ViteRouter.</p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-brand-400" />
            <div>
              <span className="text-xs font-bold text-white block">Email Alerts</span>
              <span className="text-[10px] text-slate-400 block">Get notifications when paths load in background tasks.</span>
            </div>
          </div>
          <ToggleLeft className="w-8 h-8 text-slate-500 cursor-pointer" />
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-indigo-400" />
            <div>
              <span className="text-xs font-bold text-white block">Localization</span>
              <span className="text-[10px] text-slate-400 block">Standard UTC-06 timezone formatting.</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-slate-400 bg-slate-800 px-2.5 py-1 rounded-lg border border-white/10">English (US)</span>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-fuchsia-400" />
            <div>
              <span className="text-xs font-bold text-white block">Transitions</span>
              <span className="text-[10px] text-slate-400 block">Toggle CSS transition effects across elements.</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-brand-400 bg-brand-500/10 px-2.5 py-1 rounded-lg border border-brand-500/20">Enabled</span>
        </div>
      </div>
    </div>
  );
}
