import React from 'react';
import { Link } from 'react-router-dom';
import { FaCode, FaGithub, FaLinkedin, FaTwitter, FaInstagram, FaYoutube, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark-card border-t border-brand-dark-border pt-16 pb-8 text-slate-400 font-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-brand-dark-border">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-9 h-9 bg-brand-orange rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                <FaCode className="text-white text-lg" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                NINJA<span className="text-brand-orange">CODE</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Ninja Code Academy is an elite coding camp offering structured developer paths, 1:1 doubt support, and direct placement support.
            </p>
            
            {/* Social Medias */}
            <div className="flex items-center space-x-3.5">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-xl bg-brand-dark hover:bg-brand-orange hover:text-white border border-brand-dark-border flex items-center justify-center transition-colors duration-200">
                <FaLinkedin className="text-sm" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="w-9 h-9 rounded-xl bg-brand-dark hover:bg-brand-orange hover:text-white border border-brand-dark-border flex items-center justify-center transition-colors duration-200">
                <FaGithub className="text-sm" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="w-9 h-9 rounded-xl bg-brand-dark hover:bg-brand-orange hover:text-white border border-brand-dark-border flex items-center justify-center transition-colors duration-200">
                <FaTwitter className="text-sm" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-xl bg-brand-dark hover:bg-brand-orange hover:text-white border border-brand-dark-border flex items-center justify-center transition-colors duration-200">
                <FaInstagram className="text-sm" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-xl bg-brand-dark hover:bg-brand-orange hover:text-white border border-brand-dark-border flex items-center justify-center transition-colors duration-200">
                <FaYoutube className="text-sm" />
              </a>
            </div>
          </div>

          {/* Links Column 1: Courses */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">
              Courses
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><Link to="/courses" className="hover:text-white transition-colors duration-150">Full Stack Web Dev</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors duration-150">DSA Foundation</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors duration-150">Data Science & ML</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors duration-150">Cyber Security</Link></li>
            </ul>
          </div>

          {/* Links Column 2: Resources */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">
              Resources
            </h5>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li><a href="#faq" className="hover:text-white transition-colors duration-150">FAQs Accordion</a></li>
              <li><Link to="/courses" className="hover:text-white transition-colors duration-150">Coding Contests</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors duration-150">Placement Sheets</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors duration-150">Student Success</Link></li>
            </ul>
          </div>

          {/* Links Column 3: Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">
              Contact Us
            </h5>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start space-x-3">
                <FaEnvelope className="text-brand-orange mt-0.5 flex-shrink-0" />
                <span>support@ninjacode.academy</span>
              </li>
              <li className="flex items-start space-x-3">
                <FaPhoneAlt className="text-brand-orange mt-0.5 flex-shrink-0" />
                <span>+91 1800-456-NINJA (Toll Free)</span>
              </li>
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-brand-orange mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">
                  Tech Park, Block-D, Sector-62, <br /> Noida, UP, India
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright block */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs">
          <p>
            © {currentYear} Ninja Code Academy. All rights reserved. Inspired by modern coding bootcamps.
          </p>
          <div className="flex space-x-6">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link>
            <a href="#" className="hover:text-white transition-colors">Cookie Preferences</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
