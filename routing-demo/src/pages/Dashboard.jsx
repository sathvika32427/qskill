import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, User, Settings, ArrowLeft } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  const menuItems = [
    { path: '/dashboard', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" />, end: true },
    { path: '/dashboard/profile', label: 'Profile Settings', icon: <User className="w-4 h-4" />, end: false },
    { path: '/dashboard/settings', label: 'App Settings', icon: <Settings className="w-4 h-4" />, end: false }
  ];

  return (
    <div className="flex-grow flex flex-col md:flex-row bg-slate-950">
      
      {/* Dashboard Sub Sidebar */}
      <aside className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-white/5 p-4 flex flex-col justify-between">
        <div className="space-y-6">
          
          {/* Dashboard Header */}
          <div>
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <span>📊</span> Dashboard
            </h2>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-1">
              Internal Control Panel
            </p>
          </div>

          {/* Navigation Submenu */}
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Action Button: Go Back */}
        <div className="mt-8 pt-4 border-t border-white/5">
          <button
            onClick={() => navigate(-1)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-white font-semibold rounded-xl text-xs transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Go Back
          </button>
        </div>
      </aside>

      {/* Nested View Content Area */}
      <section className="flex-grow p-6 md:p-10 bg-slate-900/40">
        <div className="max-w-4xl mx-auto h-full flex flex-col justify-center">
          <Outlet />
        </div>
      </section>
    </div>
  );
}
