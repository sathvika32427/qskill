import React, { useState } from 'react';
import { Copy, Check, Info } from 'lucide-react';

export default function Result({ value, placeholder = "Translation will appear here..." }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex flex-col bg-gray-50/50 border border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 min-h-[178px]">
      <div className="flex-1 p-4 text-base text-gray-800">
        {value ? (
          <p className="whitespace-pre-wrap leading-relaxed animate-fade-in font-medium">{value}</p>
        ) : (
          <span className="text-gray-400 italic font-normal">{placeholder}</span>
        )}
      </div>

      {/* Bottom Action Bar */}
      {value && (
        <div className="flex items-center justify-between px-4 py-2 bg-gray-100/30 border-t border-gray-100 text-xs text-gray-500">
          <span className="flex items-center gap-1.5 text-gray-400">
            <Info size={12} className="text-brand-400" />
            <span>Translated translation</span>
          </span>

          <button
            type="button"
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all active:scale-95 duration-200 ${
              copied 
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                : 'text-brand-600 hover:text-brand-700 hover:bg-brand-50 border border-transparent'
            }`}
            aria-label="Copy translated text to clipboard"
          >
            {copied ? (
              <>
                <Check size={13} className="text-emerald-500" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy size={13} />
                <span>Copy Text</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
