import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Compass, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' },
    { path: '/dashboard', label: 'Dashboard' },
  ];

  const getLinkClass = ({ isActive }) => {
    return `px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 ${
      isActive
        ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
        : 'text-slate-300 hover:text-white hover:bg-white/10'
    }`;
  };

  const getMobileLinkClass = ({ isActive }) => {
    return `block px-4 py-3 rounded-xl text-base font-semibold transition-all ${
      isActive
        ? 'bg-brand-500 text-white shadow-md'
        : 'text-slate-300 hover:text-white hover:bg-white/10'
    }`;
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-900/75 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-2 text-white font-extrabold text-lg tracking-wider">
            <div className="p-2 bg-gradient-to-tr from-brand-500 to-indigo-500 rounded-xl text-white shadow-md shadow-brand-500/20">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </div>
            <span>ViteRouter</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={getLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-white/5 bg-slate-900 px-4 pt-2 pb-4 space-y-2 animate-fade-in shadow-2xl">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={getMobileLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
