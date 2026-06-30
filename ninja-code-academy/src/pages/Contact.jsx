import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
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

    if (!form.message.trim()) {
      tempErrors.message = "Message is required.";
    } else if (form.message.trim().length < 10) {
      tempErrors.message = "Message should contain at least 10 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Connect with Career Counselors
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm font-light">
              Unsure about which learning path to choose? Contact us and get expert technical guidance in less than 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 shadow-2xl relative">
                
                {submitted ? (
                  <motion.div 
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12 space-y-4 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl"
                  >
                    <FaCheckCircle className="text-emerald-400 text-5xl mx-auto animate-bounce" />
                    <h3 className="text-xl font-bold text-white">Message Dispatched!</h3>
                    <p className="text-slate-450 text-xs max-w-md mx-auto leading-relaxed">
                      Thank you for contacting Ninja Code Academy. A senior technical placement counselor will reach out to you within 24 hours on your registered details.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="bg-brand-orange text-white px-6 py-2.5 rounded-xl text-xs font-bold"
                    >
                      Send Another Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-bold text-slate-350">Full Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-600"
                        />
                        {errors.name && <p className="text-[10px] text-rose-400 font-semibold">{errors.name}</p>}
                      </div>
                      
                      {/* Email input */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-bold text-slate-350">Email Address</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="e.g. rahul@gmail.com"
                          className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-600"
                        />
                        {errors.email && <p className="text-[10px] text-rose-400 font-semibold">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Phone input */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-xs font-bold text-slate-350">10-Digit Mobile Number</label>
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="e.g. 9876543210"
                        className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-600"
                      />
                      {errors.phone && <p className="text-[10px] text-rose-400 font-semibold">{errors.phone}</p>}
                    </div>

                    {/* Message input */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-bold text-slate-350">Your Query / Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows="5"
                        placeholder="Explain your queries or current programming background..."
                        className="w-full bg-brand-dark/50 border border-brand-dark-border focus:border-brand-orange/50 text-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-brand-orange/50 placeholder-slate-600 resize-none"
                      />
                      {errors.message && <p className="text-[10px] text-rose-400 font-semibold">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white font-bold py-3.5 rounded-2xl text-xs sm:text-sm shadow-lg shadow-brand-orange/15 transition-all duration-200"
                    >
                      Submit Counseling Ticket
                    </button>
                  </form>
                )}

              </div>
            </div>

            {/* Sidebar Details + Map Column */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Support Illustration banner */}
              <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 shadow-lg h-44 relative group">
                <img
                  src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=600&auto=format&fit=crop&q=80"
                  alt="Counselor support workspace desks"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-350"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Contact info card */}
              <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 shadow-lg space-y-6">
                <h3 className="text-base font-extrabold text-white">Support Channels</h3>
                
                <ul className="space-y-4 text-xs sm:text-sm text-slate-350 font-light">
                  <li className="flex items-start space-x-3.5">
                    <FaEnvelope className="text-brand-orange mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-200 block text-xs">Email Desk</span>
                      <span>support@ninjacode.academy</span>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3.5">
                    <FaPhoneAlt className="text-brand-orange mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-200 block text-xs">Call Hotline</span>
                      <span>+91 1800-456-NINJA</span>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3.5">
                    <FaMapMarkerAlt className="text-brand-orange mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-bold text-slate-200 block text-xs">Corporate Office</span>
                      <span>Sector-62, Noida, Uttar Pradesh, India</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map Placeholder Graphic */}
              <div className="glass-panel rounded-3xl p-4 border border-white/5 shadow-lg relative overflow-hidden h-60">
                <div className="absolute inset-0 bg-slate-900 flex items-center justify-center text-center p-6 flex-col space-y-3">
                  <FaMapMarkerAlt className="text-brand-orange text-3xl animate-bounce" />
                  <div>
                    <h4 className="text-xs font-bold text-white">Noida HQ Map View</h4>
                    <p className="text-[10px] text-slate-500 max-w-xs mt-1 leading-normal">
                      Interactive routing map temporarily sandboxed in preview build.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
