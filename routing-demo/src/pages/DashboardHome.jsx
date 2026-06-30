import React from 'react';
import { BarChart3, TrendingUp, Users } from 'lucide-react';

export default function DashboardHome() {
  const stats = [
    { title: 'Total Visits', value: '14,892', change: '+12%', icon: <Users className="w-5 h-5 text-brand-400" /> },
    { title: 'Click-thru Rate', value: '4.8%', change: '+0.4%', icon: <TrendingUp className="w-5 h-5 text-indigo-400" /> },
    { title: 'Router Queries', value: '891', change: '+25%', icon: <BarChart3 className="w-5 h-5 text-fuchsia-400" /> }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="text-xl font-bold text-white mb-1">🏠 Dashboard Home</h3>
        <p className="text-xs text-slate-400">Real-time usage metrics and routing metrics summary dashboard.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/5 shadow-md flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{s.title}</span>
              <div className="text-xl font-extrabold text-white">{s.value}</div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">{s.change}</span>
            </div>
            <div className="p-3 bg-slate-800 rounded-xl border border-white/5">{s.icon}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
