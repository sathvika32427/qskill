import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaLock, FaEnvelope, FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    let tempErrors = {};
    if (!form.email.trim()) {
      tempErrors.email = "Email address is required.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) tempErrors.email = "Please specify a valid email address.";
    }

    if (!form.password) {
      tempErrors.password = "Password is required.";
    } else if (form.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters long.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      localStorage.setItem('user', JSON.stringify({ name: 'Student Developer', email: form.email }));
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
            {/* Visual background element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-[40px] pointer-events-none" />

            <div className="space-y-6">
              {/* Header */}
              <div className="text-center space-y-1.5">
                <h1 className="text-2xl font-black text-white">Welcome Back</h1>
                <p className="text-slate-400 text-xs font-light">
                  Log in to access your coding dashboard and TAs.
                </p>
              </div>

              {success ? (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex items-center justify-center space-x-2 text-emerald-400 text-xs font-bold"
                >
                  <FaCheckCircle className="text-base flex-shrink-0 animate-bounce" />
                  <span>Authorized! Entering dashboard...</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-slate-350 flex items-center space-x-1.5">
                      <FaEnvelope className="text-slate-500" />
                      <span>Email Address</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="rahul@example.com"
                      className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-650"
                    />
                    {errors.email && <p className="text-[10px] text-rose-400 font-semibold">{errors.email}</p>}
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <label htmlFor="password" className="text-xs font-bold text-slate-350 flex items-center space-x-1.5">
                      <FaLock className="text-slate-500" />
                      <span>Password</span>
                    </label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-650"
                    />
                    {errors.password && <p className="text-[10px] text-rose-400 font-semibold">{errors.password}</p>}
                  </div>

                  {/* Remember & Forgot options */}
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                    <label className="flex items-center space-x-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.remember}
                        onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                        className="rounded border-slate-700 bg-brand-dark-card text-brand-orange focus:ring-0 focus:ring-offset-0 focus:outline-none cursor-pointer"
                      />
                      <span>Remember Me</span>
                    </label>
                    <a href="#" className="hover:text-white transition-colors duration-150">
                      Forgot Password?
                    </a>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-3.5 rounded-2xl text-xs sm:text-sm shadow-lg shadow-brand-orange/15 transition-all duration-200"
                  >
                    Log In
                  </button>
                </form>
              )}

              {/* Footer Switch */}
              <div className="pt-2 text-center text-xs text-slate-500 font-medium">
                <span>New to the academy? </span>
                <Link to="/register" className="text-brand-orange hover:text-brand-orange-hover transition-colors duration-150">
                  Register Account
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
