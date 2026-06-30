import axios from 'axios';

// Get API credentials from environment variables
const API_KEY = import.meta.env.VITE_RAPID_API_KEY;
const API_HOST = import.meta.env.VITE_RAPID_API_HOST || 'text-translator2.p.rapidapi.com';

/**
 * Translates text from source language to target language.
 * Uses RapidAPI translation services.
 * 
 * Supports multiple payload schemas depending on the configured Host:
 * 1. text-translator2.p.rapidapi.com (expects source_language, target_language, text)
 * 2. google-translate1.p.rapidapi.com (expects q, source, target)
 * 
 * @param {string} text - Text to translate
 * @param {string} sourceLang - Source language code (e.g., 'en')
 * @param {string} targetLang - Target language code (e.g., 'es')
 * @returns {Promise<string>} Translated text
 */
export const translateText = async (text, sourceLang, targetLang) => {
  if (!text || !text.trim()) {
    throw new Error('Input text cannot be empty.');
  }

  if (!API_KEY) {
    throw new Error('RapidAPI Key is not configured. Please add VITE_RAPID_API_KEY to your .env file.');
  }

  const hostLower = API_HOST.toLowerCase();
  const isGoogleStyle = hostLower.includes('google-translate') || hostLower.includes('google-translator');
  const isDeepTranslate = hostLower.includes('deep-translate');

  let url;
  let headers = {
    'x-rapidapi-key': API_KEY,
    'x-rapidapi-host': API_HOST,
  };
  let data;

  if (isGoogleStyle) {
    url = `https://${API_HOST}/language/translate/v2`;
    headers['content-type'] = 'application/x-www-form-urlencoded';
    
    // Google Translate format expects: q, target, source
    const params = new URLSearchParams();
    params.append('q', text);
    params.append('target', targetLang);
    params.append('source', sourceLang);
    data = params;
  } else if (isDeepTranslate) {
    url = `https://${API_HOST}/language/translate/v2`;
    headers['content-type'] = 'application/json';
    data = {
      q: text,
      source: sourceLang,
      target: targetLang
    };
  } else {
    // Default to text-translator2 format
    url = `https://${API_HOST}/translate`;
    headers['content-type'] = 'application/x-www-form-urlencoded';

    const params = new URLSearchParams();
    params.append('source_language', sourceLang);
    params.append('target_language', targetLang);
    params.append('text', text);
    data = params;
  }

  try {
    const response = await axios.request({
      method: 'POST',
      url,
      headers,
      data
    });

    if (response.data) {
      // 1. Format: { status: 'success', data: { translatedText: '...' } }
      if (response.data.data && response.data.data.translatedText !== undefined) {
        return response.data.data.translatedText;
      }
      
      // 2. Format: { data: { translations: [{ translatedText: '...' }] } }
      if (response.data.data && response.data.data.translations) {
        if (Array.isArray(response.data.data.translations) && response.data.data.translations[0]) {
          return response.data.data.translations[0].translatedText;
        }
        if (response.data.data.translations.translatedText) {
          return response.data.data.translations.translatedText;
        }
      }

      // 3. Simple JSON field if returned directly
      if (response.data.translatedText) {
        return response.data.translatedText;
      }
    }

    throw new Error('Invalid response structure received from translation API.');
  } catch (error) {
    console.error('Translation API Error:', error);
    
    if (error.response) {
      const status = error.response.status;
      if (status === 401 || status === 403) {
        throw new Error('API Authentication failed. Please verify your VITE_RAPID_API_KEY in the .env file.');
      } else if (status === 404) {
        throw new Error(`Endpoint not found. Please verify your VITE_RAPID_API_HOST (current: ${API_HOST}).`);
      } else if (status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      } else if (error.response.data && error.response.data.message) {
        throw new Error(error.response.data.message);
      }
    }
    
    throw new Error(error.message || 'An error occurred during translation. Please check your internet connection.');
  }
};
