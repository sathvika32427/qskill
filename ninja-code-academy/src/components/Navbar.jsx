import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaCode, FaBars, FaTimes, FaChevronDown, FaGraduationCap, FaArrowRight, FaSearch } from 'react-icons/fa';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const checkUser = () => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (e) {
        setCurrentUser(null);
      }
    } else {
      setCurrentUser(null);
    }
  };

  useEffect(() => {
    checkUser();
    window.addEventListener('auth-change', checkUser);
    
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('auth-change', checkUser);
    };
  }, []);

  // Close menus on page transitions
  useEffect(() => {
    setIsOpen(false);
    setIsDropdownOpen(false);
    setIsProfileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.dispatchEvent(new Event('auth-change'));
    setIsProfileOpen(false);
    setIsOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Courses', href: '/courses', isRoute: true },
    { name: 'Why Us', href: '/#why-us', isHash: true },
    { name: 'Success Stories', href: '/#success', isHash: true },
    { name: 'FAQ', href: '/#faq', isHash: true },
    { name: 'About Us', href: '/about', isRoute: true },
    { name: 'Contact', href: '/contact', isRoute: true }
  ];

  const handleHashClick = (e, href) => {
    if (href.startsWith('/#')) {
      const id = href.split('#')[1];
      if (location.pathname === '/') {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Let React Router transition and handle scroll
        navigate('/');
        setTimeout(() => {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 300);
      }
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'glass-panel border-b border-brand-dark-border py-3 shadow-lg shadow-black/10' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 bg-brand-orange rounded-xl flex items-center justify-center shadow-lg shadow-brand-orange/20 group-hover:scale-105 transition-transform duration-300">
              <FaCode className="text-white text-lg" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              NINJA<span className="text-brand-orange">CODE</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {/* Courses Dropdown Link */}
            <div className="relative" onMouseLeave={() => setIsDropdownOpen(false)}>
              <button 
                onMouseEnter={() => setIsDropdownOpen(true)}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center text-slate-300 hover:text-white font-semibold text-sm py-2 transition-colors duration-150"
              >
                <span>Tracks</span>
                <FaChevronDown className="ml-1 text-[10px] transition-transform duration-200" />
              </button>
              
              <div 
                className={`absolute left-0 mt-2 w-56 rounded-2xl glass-panel border border-brand-dark-border p-2 shadow-xl transition-all duration-300 ${
                  isDropdownOpen 
                    ? 'opacity-100 translate-y-0 pointer-events-auto' 
                    : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
              >
                <div className="text-[10px] font-bold uppercase text-brand-orange px-3 py-1.5 tracking-wider">
                  Category Pathways
                </div>
                <Link to="/courses" className="flex items-center px-3 py-2 rounded-xl hover:bg-white/5 text-xs font-semibold text-slate-300 hover:text-white transition-colors duration-150">
                  <FaGraduationCap className="mr-2 text-brand-orange text-sm" />
                  Web Development
                </Link>
                <Link to="/courses" className="flex items-center px-3 py-2 rounded-xl hover:bg-white/5 text-xs font-semibold text-slate-300 hover:text-white transition-colors duration-150">
                  <FaGraduationCap className="mr-2 text-indigo-400 text-sm" />
                  Data Structures (DSA)
                </Link>
                <Link to="/courses" className="flex items-center px-3 py-2 rounded-xl hover:bg-white/5 text-xs font-semibold text-slate-300 hover:text-white transition-colors duration-150">
                  <FaGraduationCap className="mr-2 text-emerald-400 text-sm" />
                  Data Science & AI
                </Link>
                <Link to="/courses" className="flex items-center px-3 py-2 rounded-xl hover:bg-white/5 text-xs font-semibold text-slate-300 hover:text-white transition-colors duration-150">
                  <FaGraduationCap className="mr-2 text-amber-400 text-sm" />
                  Cyber Security
                </Link>
              </div>
            </div>

            {/* General Navigation links */}
            {navLinks.map((link) => {
              if (link.isHash) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleHashClick(e, link.href)}
                    className="text-slate-300 hover:text-white font-semibold text-sm transition-colors duration-150"
                  >
                    {link.name}
                  </a>
                );
              }
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-slate-300 hover:text-white font-semibold text-sm transition-colors duration-150"
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center space-x-4 relative">
            <button 
              onClick={() => navigate('/courses')}
              className="text-slate-400 hover:text-white p-2 transition-colors duration-150 animate-pulse-subtle"
              aria-label="Search"
            >
              <FaSearch className="text-base" />
            </button>

            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="w-10 h-10 rounded-full bg-brand-orange hover:bg-brand-orange-hover text-white flex items-center justify-center font-extrabold text-sm sm:text-base border-2 border-white/10 shadow-lg cursor-pointer select-none transition-all duration-150 hover:scale-105"
                >
                  {currentUser.name ? currentUser.name[0].toUpperCase() : 'S'}
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-3 w-48 rounded-2xl glass-panel border border-brand-dark-border p-2 shadow-2xl z-50">
                    <div className="px-3 py-2 border-b border-brand-dark-border/50 mb-1">
                      <p className="text-[10px] text-slate-505 font-bold uppercase tracking-wider">Account</p>
                      <p className="text-xs text-white font-extrabold truncate">{currentUser.name || 'Student'}</p>
                    </div>
                    <button className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-350 hover:text-white transition-colors">
                      My Profile
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-350 hover:text-white transition-colors">
                      My Courses
                    </button>
                    <button className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-350 hover:text-white transition-colors">
                      Settings
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-500/10 text-xs text-rose-450 font-bold transition-colors mt-1"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-white text-sm font-bold transition-colors duration-150">
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-brand-orange hover:bg-brand-orange-hover text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-brand-orange/15 hover:shadow-brand-orange/25 transition-all duration-200 flex items-center space-x-1.5 border border-brand-orange/30"
                >
                  <span>Sign Up</span>
                  <FaArrowRight className="text-xs" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="lg:hidden flex items-center space-x-3">
            <button 
              onClick={() => navigate('/courses')}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg border border-brand-dark-border"
              aria-label="Search"
            >
              <FaSearch className="text-sm" />
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white focus:outline-none p-1.5 rounded-lg border border-brand-dark-border"
              aria-label="Toggle Menu"
            >
              {isOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`lg:hidden fixed inset-y-0 right-0 z-40 w-64 bg-brand-dark/95 border-l border-brand-dark-border backdrop-blur-lg transform transition-transform duration-300 shadow-2xl ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full justify-between p-6 pt-24">
          <div className="flex flex-col space-y-5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Navigation</div>
            
            <Link to="/courses" onClick={() => setIsOpen(false)} className="text-slate-200 hover:text-brand-orange text-base font-semibold">
              Explore Courses
            </Link>

            {navLinks.filter(l => l.name !== 'Courses').map((link) => {
              if (link.isHash) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      setIsOpen(false);
                      handleHashClick(e, link.href);
                    }}
                    className="text-slate-200 hover:text-brand-orange text-base font-semibold transition-colors"
                  >
                    {link.name}
                  </a>
                );
              }
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-slate-200 hover:text-brand-orange text-base font-semibold transition-colors"
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col space-y-4 pt-4 border-t border-brand-dark-border">
            {currentUser ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-3 mb-2 px-2">
                  <div className="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center font-extrabold text-sm sm:text-base border border-white/10">
                    {currentUser.name ? currentUser.name[0].toUpperCase() : 'S'}
                  </div>
                  <div className="truncate">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Student Profile</p>
                    <p className="text-xs text-white font-extrabold truncate">{currentUser.name}</p>
                  </div>
                </div>
                <button className="w-full text-left bg-brand-dark/50 border border-brand-dark-border py-2.5 px-4 rounded-xl text-xs text-slate-300 font-semibold hover:text-white">
                  My Profile
                </button>
                <button className="w-full text-left bg-brand-dark/50 border border-brand-dark-border py-2.5 px-4 rounded-xl text-xs text-slate-300 font-semibold hover:text-white">
                  My Courses
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full bg-rose-500/10 border border-rose-500/20 py-2.5 px-4 rounded-xl text-xs text-rose-400 font-bold hover:bg-rose-500/20"
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link 
                  to="/login" 
                  onClick={() => setIsOpen(false)}
                  className="w-full text-slate-300 hover:text-white border border-brand-dark-border py-2.5 rounded-xl text-xs font-bold text-center transition-colors duration-150"
                >
                  Login
                </Link>
                <Link 
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all duration-150 text-center"
                >
                  <span>Sign Up</span>
                  <FaArrowRight className="text-xs" />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
        />
      )}
    </nav>
  );
}
