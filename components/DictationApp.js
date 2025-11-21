'use client';

import { useState, useEffect } from 'react';
import AudioPlayer from './AudioPlayer';
import DictationInput from './DictationInput';
import ResultView from './ResultView';

export default function DictationApp() {
  const [currentSentence, setCurrentSentence] = useState(null);
  const [userInput, setUserInput] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [level, setLevel] = useState('beginner');
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [allSentences, setAllSentences] = useState([]);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [currentPlayIndex, setCurrentPlayIndex] = useState(0);
  const [shouldAutoPlay, setShouldAutoPlay] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadSentences('beginner');
  }, []);

  const loadSentences = async (targetLevel) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/sentences?level=${targetLevel}`);
      const data = await res.json();
      setAllSentences(data);
      
      if (data.length > 0) {
        pickRandomSentence(data);
      }
    } catch (error) {
      console.error('Failed to fetch sentences:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const pickRandomSentence = (sentences = allSentences) => {
    if (sentences.length > 0) {
      const randomIndex = Math.floor(Math.random() * sentences.length);
      setCurrentSentence(sentences[randomIndex]);
      setUserInput('');
      setShowResult(false);
    }
  };

  const nextQuestion = () => {
    if (isPlayingAll) {
      stopPlayAll();
    }
    setShouldAutoPlay(true);
    pickRandomSentence();
  };

  const startPlayAll = () => {
    if (allSentences.length === 0) return;
    setIsPlayingAll(true);
    setCurrentPlayIndex(0);
    setCurrentSentence(allSentences[0]);
    setUserInput('');
    setShowResult(false);
  };

  const stopPlayAll = () => {
    setIsPlayingAll(false);
  };

  const handleAudioEnded = () => {
    if (isPlayingAll) {
      const nextIndex = currentPlayIndex + 1;
      if (nextIndex < allSentences.length) {
        setCurrentPlayIndex(nextIndex);
        setCurrentSentence(allSentences[nextIndex]);
        setUserInput('');
        setShowResult(false);
      } else {
        setCurrentPlayIndex(0);
        setCurrentSentence(allSentences[0]);
        setUserInput('');
        setShowResult(false);
      }
    }
  };

  const handleLevelChange = (newLevel) => {
    setLevel(newLevel);
    stopPlayAll();
    setShouldAutoPlay(false);
    loadSentences(newLevel);
  };

  const handleSubmit = (text) => {
    setUserInput(text);
    setShowResult(true);
  };

  if (!mounted || !currentSentence) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-pulse text-gray-400">Loading Dojo...</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Dictation Dojo
        </h1>
        <p className="text-lg text-gray-500">Listen carefully and type exactly what you hear.</p>
      </div>

      {/* Level Selector */}
      <div className="flex justify-center space-x-4">
        {['beginner', 'intermediate', 'advanced'].map((l) => (
          <button
            key={l}
            onClick={() => handleLevelChange(l)}
            className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide transition-all ${
              level === l 
                ? 'bg-indigo-600 text-white shadow-lg transform scale-105' 
                : 'bg-white text-gray-500 hover:bg-gray-100'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center space-y-8">
        <div className="flex space-x-4">
          {!isPlayingAll ? (
            <button
              onClick={startPlayAll}
              className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors font-medium shadow-md flex items-center space-x-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              <span>Play All</span>
            </button>
          ) : (
            <button
              onClick={stopPlayAll}
              className="px-6 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors font-medium shadow-md flex items-center space-x-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
              </svg>
              <span>Stop Playing</span>
            </button>
          )}
        </div>

        <AudioPlayer 
          text={currentSentence.text} 
          autoPlay={shouldAutoPlay || isPlayingAll}
          onEnded={handleAudioEnded}
        />

        <div className="w-full flex justify-center">
          {!showResult ? (
            <DictationInput onSubmit={handleSubmit} />
          ) : (
            <ResultView 
              original={currentSentence.text} 
              userInput={userInput} 
              onNext={nextQuestion} 
            />
          )}
        </div>
      </div>
    </div>
  );
}
