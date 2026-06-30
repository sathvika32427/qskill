import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaUser, FaLock, FaEnvelope, FaPhone, FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    let tempErrors = {};
    if (!form.name.trim()) tempErrors.name = "Full name is required.";
    
    if (!form.email.trim()) {
      tempErrors.email = "Email address is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) tempErrors.email = "Please specify a valid email address.";
    }

    if (!form.phone.trim()) {
      tempErrors.phone = "Phone number is required.";
    } else {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(form.phone)) tempErrors.phone = "Provide a valid 10-digit mobile number.";
    }

    if (!form.password) {
      tempErrors.password = "Password is required.";
    } else if (form.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters long.";
    }

    if (!form.confirmPassword) {
      tempErrors.confirmPassword = "Confirm password is required.";
    } else if (form.confirmPassword !== form.password) {
      tempErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem('user', JSON.stringify({ name: form.name || 'Student Developer', email: form.email }));
      window.dispatchEvent(new Event('auth-change'));
      setSuccess(true);
      setTimeout(() => {
        navigate('/');
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow pt-32 pb-24 flex items-center justify-center">
        <div className="max-w-md w-full px-4 relative z-10">
          
          <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 shadow-2xl relative overflow-hidden border-glow">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-[40px] pointer-events-none" />

            <div className="space-y-6">
              {/* Header */}
              <div className="text-center space-y-1.5">
                <h1 className="text-2xl font-black text-white">Create Account</h1>
                <p className="text-slate-400 text-xs font-light">
                  Join our academy and launch your technical career.
                </p>
              </div>

              {success ? (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex items-center justify-center space-x-2 text-emerald-400 text-xs font-bold"
                >
                  <FaCheckCircle className="text-base flex-shrink-0 animate-bounce" />
                  <span>Account Registered! Launching Academy...</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-slate-350 flex items-center space-x-1.5">
                      <FaUser className="text-slate-500 text-[10px]" />
                      <span>Full Name</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Anand Sen"
                      className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-650"
                    />
                    {errors.name && <p className="text-[10px] text-rose-400 font-semibold">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-slate-350 flex items-center space-x-1.5">
                      <FaEnvelope className="text-slate-500 text-[10px]" />
                      <span>Email Address</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="anand@example.com"
                      className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-650"
                    />
                    {errors.email && <p className="text-[10px] text-rose-400 font-semibold">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-slate-350 flex items-center space-x-1.5">
                      <FaPhone className="text-slate-500 text-[10px]" />
                      <span>10-Digit Mobile Phone</span>
                    </label>
                    <input
                      type="text"
                      id="phone"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-650"
                    />
                    {errors.phone && <p className="text-[10px] text-rose-400 font-semibold">{errors.phone}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Password */}
                    <div className="space-y-1.5">
                      <label htmlFor="pass" className="text-xs font-bold text-slate-350 flex items-center space-x-1.5">
                        <FaLock className="text-slate-500 text-[10px]" />
                        <span>Password</span>
                      </label>
                      <input
                        type="password"
                        id="pass"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        placeholder="••••••••"
                        className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-650"
                      />
                      {errors.password && <p className="text-[10px] text-rose-400 font-semibold">{errors.password}</p>}
                    </div>

                    {/* Confirm Password */}
                    <div className="space-y-1.5">
                      <label htmlFor="confirmPass" className="text-xs font-bold text-slate-350 flex items-center space-x-1.5">
                        <FaLock className="text-slate-500 text-[10px]" />
                        <span>Confirm Password</span>
                      </label>
                      <input
                        type="password"
                        id="confirmPass"
                        value={form.confirmPassword}
                        onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                        placeholder="••••••••"
                        className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-650"
                      />
                      {errors.confirmPassword && <p className="text-[10px] text-rose-400 font-semibold">{errors.confirmPassword}</p>}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-3.5 rounded-2xl text-xs sm:text-sm shadow-lg shadow-brand-orange/15 transition-all duration-200"
                  >
                    Register Account
                  </button>
                </form>
              )}

              {/* Toggle to login */}
              <div className="pt-2 text-center text-xs text-slate-500 font-medium">
                <span>Already have an account? </span>
                <Link to="/login" className="text-brand-orange hover:text-brand-orange-hover transition-colors duration-150">
                  Log In Here
                </Link>
              </div>

            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
