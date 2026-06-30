import React, { useState } from 'react';
import { ArrowRightLeft, Volume2, Sparkles, AlertCircle, X, HelpCircle } from 'lucide-react';
import LanguageSelect, { languages } from './LanguageSelect';
import TextArea from './TextArea';
import Result from './Result';
import Loader from './Loader';
import { translateText } from '../services/api';

export default function Translator() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('hi');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    setIsLoading(true);
    setError('');

    try {
      const translated = await translateText(inputText, sourceLang, targetLang);
      setOutputText(translated);
    } catch (err) {
      setError(err.message || 'Failed to connect to the translation API. Please try again.');
      setOutputText('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(outputText);
    setOutputText(inputText);
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setError('');
  };

  // Premium feature: Web Speech API synthesis for pronunciation
  const speakText = (text, langCode) => {
    if (!text) return;
    
    // Stop any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    // Standard translation languages usually map standard language codes, e.g. hi -> hi-IN, fr -> fr-FR
    let speechLang = langCode;
    if (langCode === 'en') speechLang = 'en-US';
    else if (langCode === 'hi') speechLang = 'hi-IN';
    else if (langCode === 'te') speechLang = 'te-IN';
    else if (langCode === 'ta') speechLang = 'ta-IN';
    else if (langCode === 'fr') speechLang = 'fr-FR';
    else if (langCode === 'es') speechLang = 'es-ES';
    else if (langCode === 'ja') speechLang = 'ja-JP';
    else if (langCode === 'ko') speechLang = 'ko-KR';
    else if (langCode === 'de') speechLang = 'de-DE';
    else if (langCode === 'zh') speechLang = 'zh-CN';
    else if (langCode === 'ar') speechLang = 'ar-SA';
    
    utterance.lang = speechLang;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full max-w-4xl glass-panel rounded-3xl shadow-xl overflow-hidden animate-slide-up border border-white/50 p-6 md:p-8">
      {/* Error Message Alert */}
      {error && (
        <div className="mb-6 flex items-start justify-between gap-3 p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-700 text-sm animate-fade-in">
          <div className="flex items-center gap-2.5">
            <AlertCircle className="shrink-0 text-rose-500" size={18} />
            <p className="font-medium">{error}</p>
          </div>
          <button 
            type="button" 
            onClick={() => setError('')} 
            className="text-rose-400 hover:text-rose-600 transition-colors p-0.5 rounded-lg hover:bg-rose-100/50"
            aria-label="Dismiss error"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Language Selector Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 md:gap-8 mb-6">
        <LanguageSelect 
          label="Source Language" 
          value={sourceLang} 
          onChange={setSourceLang} 
        />
        
        {/* Swap Button */}
        <button
          type="button"
          onClick={handleSwap}
          className="p-3 bg-white hover:bg-brand-50 border border-gray-200 text-brand-600 hover:text-brand-700 rounded-full shadow-sm transition-all hover:scale-110 active:scale-95 duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500 shrink-0 mt-3 sm:mt-5"
          title="Swap Languages and Text"
          aria-label="Swap source and target languages"
        >
          <ArrowRightLeft size={18} className="rotate-90 sm:rotate-0 transition-transform duration-300" />
        </button>
        
        <LanguageSelect 
          label="Target Language" 
          value={targetLang} 
          onChange={setTargetLang} 
          excludeCode={sourceLang} 
        />
      </div>

      {/* Translation Panels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative mb-6">
        {/* Left Side: Input Text Area */}
        <div className="relative flex flex-col gap-2">
          <TextArea
            value={inputText}
            onChange={(text) => {
              setInputText(text);
              if (error) setError('');
            }}
            placeholder="Type your text to translate..."
            onClear={handleClear}
          />
          {inputText && (
            <button
              type="button"
              onClick={() => speakText(inputText, sourceLang)}
              className="absolute bottom-11 left-3 p-1.5 bg-white/90 hover:bg-gray-100 text-gray-500 rounded-lg hover:text-brand-600 border border-gray-100 shadow-sm transition-all active:scale-90"
              title="Listen to input text"
              aria-label="Listen to input text pronunciation"
            >
              <Volume2 size={15} />
            </button>
          )}
        </div>

        {/* Right Side: Result Output Panel */}
        <div className="relative">
          <Result value={outputText} />
          {isLoading && <Loader />}
          {outputText && !isLoading && (
            <button
              type="button"
              onClick={() => speakText(outputText, targetLang)}
              className="absolute bottom-11 left-3 p-1.5 bg-white/90 hover:bg-gray-100 text-gray-500 rounded-lg hover:text-brand-600 border border-gray-100 shadow-sm transition-all active:scale-90"
              title="Listen to translation"
              aria-label="Listen to translated text pronunciation"
            >
              <Volume2 size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Bottom Actions Row */}
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={handleTranslate}
          disabled={!inputText.trim() || isLoading}
          className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-brand-600 to-indigo-600 disabled:from-gray-300 disabled:to-gray-400 text-white font-semibold rounded-xl shadow-md hover:shadow-lg disabled:shadow-none hover:scale-[1.02] active:scale-95 disabled:hover:scale-100 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed text-base font-medium shrink-0"
        >
          <Sparkles size={16} />
          <span>Translate</span>
        </button>
      </div>

      {/* API Setup Help Text */}
      <div className="mt-8 flex items-center justify-center gap-2 py-3 bg-brand-50/50 border border-brand-100/50 rounded-2xl text-xs text-brand-800">
        <HelpCircle size={14} className="text-brand-600 shrink-0" />
        <p className="font-medium text-center">
          Note: Make sure your <strong>.env</strong> file is updated with your <strong>VITE_RAPID_API_KEY</strong> and host settings to enable live translator requests.
        </p>
      </div>
    </div>
  );
}
