import React, { useState } from 'react';
import { FaPaperPlane, FaCheckCircle, FaEnvelopeOpenText } from 'react-icons/fa';

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setError("Email address is required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please provide a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="relative py-20 bg-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative glass-panel rounded-3xl overflow-hidden border border-brand-orange/20 shadow-2xl border-glow">
          
          {/* Subtle Background Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/15 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-600/10 rounded-full blur-[60px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-12 relative z-10">
            
            {/* Left Column: Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="w-11 h-11 bg-brand-orange/10 rounded-2xl flex items-center justify-center mx-auto lg:mx-0 text-brand-orange border border-brand-orange/20">
                <FaEnvelopeOpenText className="text-lg animate-bounce" style={{ animationDuration: '3s' }} />
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Unlock Coding Tips & Placements Updates
              </h3>
              
              <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
                Join our newsletter list. Get weekly coding problems sheets, system architecture articles, student interview templates, and direct referral postings.
              </p>

              {subscribed ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl flex items-center justify-center lg:justify-start space-x-2.5 max-w-md mx-auto lg:mx-0">
                  <FaCheckCircle className="text-emerald-400 text-base flex-shrink-0 animate-pulse" />
                  <span className="text-xs sm:text-sm text-emerald-400 font-semibold">
                    Thank you! You have joined the Ninja Circle list.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3 max-w-md mx-auto lg:mx-0">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="email"
                      placeholder="Enter your professional email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      className="flex-grow bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-white rounded-2xl px-5 py-3.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-500 transition-all duration-200"
                    />
                    <button
                      type="submit"
                      className="bg-brand-orange hover:bg-brand-orange-hover text-white font-bold px-6 py-3.5 rounded-2xl text-xs transition-all duration-200 flex items-center justify-center space-x-2 shrink-0 shadow-lg shadow-brand-orange/15 border border-brand-orange/40"
                    >
                      <span>Join Now</span>
                      <FaPaperPlane className="text-[10px]" />
                    </button>
                  </div>
                  {error && (
                    <p className="text-xs font-semibold text-rose-400 text-center lg:text-left">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>

            {/* Right Column: Student Study Illustration from Unsplash */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="h-56 rounded-2xl overflow-hidden border border-white/5 shadow-lg relative group">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=80"
                  alt="Student reading online updates"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-dark/20 to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
