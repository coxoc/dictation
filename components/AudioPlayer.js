'use client';
import { useState, useEffect } from 'react';

export default function AudioPlayer({ text, autoPlay = false, onEnded = () => {} }) {
  const [rate, setRate] = useState(1.0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);

  // Load voices
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      // Filter for English voices
      const englishVoices = availableVoices.filter(v => v.lang.startsWith('en'));
      setVoices(englishVoices);

      // Try to select a good default voice
      if (englishVoices.length > 0) {
        const preferred = englishVoices.find(v => 
          v.name.includes('Google') || v.name.includes('Premium') || v.name.includes('Enhanced')
        );
        setSelectedVoice(preferred || englishVoices[0]);
      }
    };

    loadVoices();
    
    // Chrome loads voices asynchronously
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Cancel speech when component unmounts or text changes
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text]);

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && text && selectedVoice) {
      speak();
    }
  }, [text, autoPlay, selectedVoice]);

  const speak = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
    
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => {
      setIsPlaying(false);
      onEnded();
    };
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center space-y-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 w-full max-w-md">
      <div className="w-full space-y-2">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Voice</label>
        <select
          value={selectedVoice?.name || ''}
          onChange={(e) => {
            const voice = voices.find(v => v.name === e.target.value);
            setSelectedVoice(voice);
          }}
          className="w-full p-2 border border-gray-200 rounded-lg text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
        >
          {voices.map((voice) => (
            <option key={voice.name} value={voice.name}>
              {voice.name}
            </option>
          ))}
          {voices.length === 0 && <option>Loading voices...</option>}
        </select>
      </div>

      <div className="flex space-x-2">
        <button 
          onClick={speak}
          disabled={isPlaying}
          className="flex items-center space-x-2 px-8 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform active:scale-95 font-medium shadow-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
          <span>{isPlaying ? 'Playing...' : 'Play Audio'}</span>
        </button>
      </div>
      
      <div className="flex items-center space-x-3 text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-lg">
        <span className="font-medium">Speed:</span>
        {[0.8, 1.0, 1.2].map((r) => (
          <button
            key={r}
            onClick={() => setRate(r)}
            className={`px-2 py-1 rounded transition-colors ${rate === r ? 'bg-indigo-100 text-indigo-700 font-bold' : 'hover:bg-gray-200'}`}
          >
            {r}x
          </button>
        ))}
      </div>
    </div>
  );
}
