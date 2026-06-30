import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './components/Header';
import StringDisplay from './components/StringDisplay';
import OptionsContainer from './components/OptionsContainer';
import StrengthIndicator from './components/StrengthIndicator';

export default function App() {
  // State variables as required
  const [generatedString, setGeneratedString] = useState('');
  const [length, setLength] = useState(12);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [copied, setCopied] = useState(false);

  // Ref to track timeout for copy success notification resetting
  const copyTimeoutRef = useRef(null);

  // Memoized string generation function using useCallback
  const generateString = useCallback(() => {
    let charset = '';
    if (uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (numbers) charset += '0123456789';
    if (symbols) charset += '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    if (charset.length === 0) {
      setGeneratedString('');
      return;
    }

    let result = '';
    const charsetLength = charset.length;
    
    // To ensure randomness across all platforms and clear seed distribution
    const array = new Uint32Array(length);
    window.crypto.getRandomValues(array);
    
    for (let i = 0; i < length; i++) {
      result += charset[array[i] % charsetLength];
    }
    
    setGeneratedString(result);
    setCopied(false);
  }, [length, uppercase, lowercase, numbers, symbols]);

  // Automatically regenerate the string whenever dependencies change
  useEffect(() => {
    generateString();
  }, [length, uppercase, lowercase, numbers, symbols, generateString]);

  // Clean up any pending timeouts on unmount
  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  // Copy to clipboard handler
  const handleCopy = useCallback(() => {
    if (!generatedString) return;
    
    navigator.clipboard.writeText(generatedString)
      .then(() => {
        setCopied(true);
        if (copyTimeoutRef.current) {
          clearTimeout(copyTimeoutRef.current);
        }
        copyTimeoutRef.current = setTimeout(() => {
          setCopied(false);
        }, 2000);
      })
      .catch((err) => {
        console.error('Failed to copy text: ', err);
      });
  }, [generatedString]);

  // Reset to default settings
  const handleReset = useCallback(() => {
    setLength(12);
    setUppercase(true);
    setLowercase(true);
    setNumbers(true);
    setSymbols(false);
    setCopied(false);
  }, []);

  // Disable check to see if no options are checked
  const isNoneSelected = !uppercase && !lowercase && !numbers && !symbols;

  return (
    <div className="min-h-screen bg-slate-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-indigo-950 to-slate-950 flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
      
      {/* Decorative Floating Blobs */}
      <div className="absolute top-1/10 left-1/10 w-64 md:w-80 h-64 md:h-80 bg-brand-500/20 rounded-full filter blur-3xl animate-blob pointer-events-none" />
      <div className="absolute bottom-1/10 right-1/10 w-72 md:w-96 h-72 md:h-96 bg-fuchsia-500/10 rounded-full filter blur-3xl animate-blob animation-delay-2000 pointer-events-none" />
      
      {/* Centered Main Card */}
      <main className="relative w-full max-w-xl glass-panel shadow-2xl rounded-3xl p-6 md:p-8 backdrop-blur-xl border border-white/20 transition-all duration-300 hover:shadow-brand-500/5 animate-slide-up">
        
        {/* Header Component */}
        <Header />

        {/* Inner panel dividing components for structure */}
        <div className="space-y-6">
          {/* Main output displaying the string */}
          <StringDisplay
            generatedString={generatedString}
            onCopy={handleCopy}
            onGenerate={generateString}
            onReset={handleReset}
            copied={copied}
            isDisabled={isNoneSelected}
          />

          {/* Strength Level Indicator (Bonus UI helper) */}
          <StrengthIndicator
            length={length}
            uppercase={uppercase}
            lowercase={lowercase}
            numbers={numbers}
            symbols={symbols}
          />

          {/* Divider */}
          <div className="h-px bg-slate-200/60" />

          {/* Options Slider and Checkboxes */}
          <OptionsContainer
            length={length}
            setLength={setLength}
            uppercase={uppercase}
            setUppercase={setUppercase}
            lowercase={lowercase}
            setLowercase={setLowercase}
            numbers={numbers}
            setNumbers={setNumbers}
            symbols={symbols}
            setSymbols={setSymbols}
          />
        </div>

        {/* Footer info/attribution */}
        <div className="mt-8 text-center">
          <p className="text-[10px] md:text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Securely compiled in-browser using Web Crypto APIs
          </p>
        </div>
      </main>
    </div>
  );
}
