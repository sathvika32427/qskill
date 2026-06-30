import React from 'react';
import { Type, Sparkles, Hash } from 'lucide-react';

export default function OptionsContainer({
  length,
  setLength,
  uppercase,
  setUppercase,
  lowercase,
  setLowercase,
  numbers,
  setNumbers,
  symbols,
  setSymbols
}) {
  return (
    <div className="space-y-6">
      {/* Slider Option */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
            <span className="flex items-center justify-center w-5 h-5 bg-brand-100 text-brand-600 rounded-md text-xs font-bold">L</span>
            String Length
          </label>
          <span className="px-2.5 py-1 text-xs font-bold text-brand-700 bg-brand-50 border border-brand-100 rounded-lg shadow-sm font-mono">
            {length} chars
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold text-slate-400 font-mono">4</span>
          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
            className="w-full h-2 rounded-lg cursor-pointer accent-brand-600"
          />
          <span className="text-xs font-semibold text-slate-400 font-mono">50</span>
        </div>
      </div>

      {/* Checkbox Options Grid */}
      <div>
        <label className="text-sm font-semibold text-slate-700 block mb-3">
          Character Pool Customization
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Uppercase Option */}
          <label
            className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 select-none ${
              uppercase
                ? 'border-brand-500 bg-brand-50/30 text-brand-900 shadow-sm'
                : 'border-slate-100 hover:border-slate-200 text-slate-600 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${uppercase ? 'bg-brand-500 text-white' : 'bg-slate-50 text-slate-500'}`}>
                <Type className="w-4 h-4" />
              </div>
              <div>
                <span className="text-sm font-bold block leading-tight">Uppercase Letters</span>
                <span className="text-[10px] text-slate-400 font-mono block">A - Z</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={uppercase}
              onChange={(e) => setUppercase(e.target.checked)}
              className="w-4 h-4 text-brand-600 border-slate-300 rounded focus:ring-brand-500 cursor-pointer"
            />
          </label>

          {/* Lowercase Option */}
          <label
            className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 select-none ${
              lowercase
                ? 'border-brand-500 bg-brand-50/30 text-brand-900 shadow-sm'
                : 'border-slate-100 hover:border-slate-200 text-slate-600 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${lowercase ? 'bg-brand-500 text-white' : 'bg-slate-50 text-slate-500'}`}>
                <Type className="w-4 h-4 transform scale-x-[-1]" />
              </div>
              <div>
                <span className="text-sm font-bold block leading-tight">Lowercase Letters</span>
                <span className="text-[10px] text-slate-400 font-mono block">a - z</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={lowercase}
              onChange={(e) => setLowercase(e.target.checked)}
              className="w-4 h-4 text-brand-600 border-slate-300 rounded focus:ring-brand-500 cursor-pointer"
            />
          </label>

          {/* Numbers Option */}
          <label
            className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 select-none ${
              numbers
                ? 'border-brand-500 bg-brand-50/30 text-brand-900 shadow-sm'
                : 'border-slate-100 hover:border-slate-200 text-slate-600 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${numbers ? 'bg-brand-500 text-white' : 'bg-slate-50 text-slate-500'}`}>
                <Hash className="w-4 h-4" />
              </div>
              <div>
                <span className="text-sm font-bold block leading-tight">Include Numbers</span>
                <span className="text-[10px] text-slate-400 font-mono block">0 - 9</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={numbers}
              onChange={(e) => setNumbers(e.target.checked)}
              className="w-4 h-4 text-brand-600 border-slate-300 rounded focus:ring-brand-500 cursor-pointer"
            />
          </label>

          {/* Symbols Option */}
          <label
            className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200 select-none ${
              symbols
                ? 'border-brand-500 bg-brand-50/30 text-brand-900 shadow-sm'
                : 'border-slate-100 hover:border-slate-200 text-slate-600 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${symbols ? 'bg-brand-500 text-white' : 'bg-slate-50 text-slate-500'}`}>
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-sm font-bold block leading-tight">Special Characters</span>
                <span className="text-[10px] text-slate-400 font-mono block">!@#$%^&amp;*()_+~</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={symbols}
              onChange={(e) => setSymbols(e.target.checked)}
              className="w-4 h-4 text-brand-600 border-slate-300 rounded focus:ring-brand-500 cursor-pointer"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
