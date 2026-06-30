import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <div className="flex-grow flex items-center justify-center p-6 md:p-12 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950">
      <div className="max-w-xl w-full text-center space-y-8 animate-slide-up">
        {/* Page Icon Banner */}
        <div className="inline-flex items-center justify-center p-4 bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 rounded-3xl mb-2">
          <Mail className="w-8 h-8" />
        </div>

        {/* Heading */}
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            ✉️ Contact <span className="bg-gradient-to-r from-fuchsia-400 to-brand-400 bg-clip-text text-transparent">Our Developers</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-sm mx-auto font-medium">
            Have questions about client-side routing, hooks, or parameters? Leave us a message.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/10 shadow-2xl backdrop-blur-md text-left">
          {submitted ? (
            <div className="text-center py-8 space-y-3 animate-fade-in">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
              <h3 className="text-lg font-bold text-white">Message Transmitted!</h3>
              <p className="text-xs text-slate-400">Thank you. Your inquiry has been processed successfully.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we assist you?"
                  required
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-brand-500/20 active:scale-95"
              >
                Send Message
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
