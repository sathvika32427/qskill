import React from 'react';

export default function Header() {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center justify-center p-3 bg-brand-100 rounded-2xl mb-4 shadow-sm animate-pulse-slow">
        <span className="text-4xl" role="img" aria-label="lock">
          🔐
        </span>
      </div>
      <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight leading-none mb-3">
        Random <span className="bg-gradient-to-r from-brand-600 to-fuchsia-500 bg-clip-text text-transparent">String Generator</span>
      </h1>
      <p className="text-sm md:text-base text-slate-500 max-w-sm mx-auto font-medium">
        Generate secure, highly customizable random strings for passwords, tokens, or unique identifiers instantly.
      </p>
    </div>
  );
}
