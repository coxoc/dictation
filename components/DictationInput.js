'use client';
import { useState } from 'react';

export default function DictationInput({ onSubmit }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSubmit(text);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl space-y-4">
      <div className="relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type what you hear..."
          className="w-full h-32 p-4 text-lg border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all resize-none outline-none text-gray-800 placeholder-gray-400"
          autoFocus
        />
        <div className="absolute bottom-4 right-4 text-xs text-gray-400">
          {text.length} chars
        </div>
      </div>
      
      <button
        type="submit"
        disabled={!text.trim()}
        className="w-full py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold shadow-lg"
      >
        Check Answer
      </button>
    </form>
  );
}
