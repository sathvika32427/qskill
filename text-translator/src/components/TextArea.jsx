import React from 'react';
import { Trash2 } from 'lucide-react';

export default function TextArea({ value, onChange, placeholder, maxLength = 2000, onClear }) {
  const currentLength = value.length;

  return (
    <div className="flex flex-col bg-white/50 border border-gray-100 rounded-2xl shadow-inner-sm overflow-hidden transition-all duration-300 focus-within:ring-2 focus-within:ring-brand-400 focus-within:border-transparent">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        rows={6}
        className="w-full p-4 bg-transparent border-0 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 text-base resize-none"
        aria-label="Source text for translation"
      />
      
      {/* Bottom Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50/50 border-t border-gray-100/80 text-xs text-gray-500">
        <span className={`${currentLength >= maxLength ? 'text-rose-500 font-bold' : 'text-gray-400'}`}>
          {currentLength.toLocaleString()} / {maxLength.toLocaleString()} characters
        </span>
        
        {value && (
          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-1 px-2.5 py-1 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all active:scale-95 duration-200"
            title="Clear all text"
            aria-label="Clear input text"
          >
            <Trash2 size={13} />
            <span className="font-medium">Clear</span>
          </button>
        )}
      </div>
    </div>
  );
}
