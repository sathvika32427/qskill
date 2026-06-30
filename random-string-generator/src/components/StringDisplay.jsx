import React, { useRef } from 'react';
import { Copy, Check, RotateCcw, Zap } from 'lucide-react';

export default function StringDisplay({
  generatedString,
  onCopy,
  onGenerate,
  onReset,
  copied,
  isDisabled
}) {
  const inputRef = useRef(null);

  const handleCopyClick = () => {
    if (!generatedString) return;
    inputRef.current?.select();
    onCopy();
  };

  return (
    <div className="space-y-4">
      {/* Readonly Output Container */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          readOnly
          value={generatedString || 'Choose some options below...'}
          className={`w-full p-4 pr-12 text-slate-800 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-center text-lg md:text-xl font-semibold shadow-inner focus:outline-none transition-all duration-300 ${
            !generatedString ? 'text-slate-400 font-sans italic text-sm' : ''
          }`}
          placeholder="Your secure string will appear here..."
        />
        {generatedString && (
          <button
            onClick={handleCopyClick}
            title="Copy to clipboard"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-2 rounded-xl text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200"
          >
            {copied ? <Check className="w-5 h-5 text-emerald-600 animate-scale" /> : <Copy className="w-5 h-5" />}
          </button>
        )}
      </div>

      {/* Copy Success Feedback */}
      {copied && (
        <div className="flex items-center gap-2 justify-center py-2 px-4 bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold rounded-xl animate-fade-in">
          <Check className="w-4 h-4 text-emerald-600" />
          Successfully copied to clipboard!
        </div>
      )}

      {/* Actions buttons grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        {/* Reset Button */}
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-200 text-slate-600 font-semibold rounded-xl bg-white hover:bg-slate-50 hover:text-slate-800 transition-all duration-150 active:scale-95 shadow-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>

        {/* Copy Button (Explicit) */}
        <button
          onClick={handleCopyClick}
          disabled={!generatedString}
          className={`flex items-center justify-center gap-2 px-4 py-3 font-semibold rounded-xl transition-all duration-150 active:scale-95 shadow-sm border ${
            copied
              ? 'bg-emerald-500 border-emerald-500 text-white hover:bg-emerald-600'
              : generatedString
              ? 'bg-slate-800 border-slate-800 text-white hover:bg-slate-900 hover:shadow-md'
              : 'bg-slate-100 border-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied!' : 'Copy'}
        </button>

        {/* Generate Button */}
        <button
          onClick={onGenerate}
          disabled={isDisabled}
          className={`flex items-center justify-center gap-2 px-4 py-3 font-bold rounded-xl transition-all duration-200 active:scale-95 shadow-sm ${
            isDisabled
              ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
              : 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white hover:from-brand-700 hover:to-indigo-700 hover:shadow-lg hover:shadow-brand-500/20'
          }`}
        >
          <Zap className="w-4 h-4" />
          Generate
        </button>
      </div>
    </div>
  );
}
