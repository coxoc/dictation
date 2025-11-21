export default function ResultView({ original, userInput, onNext }) {
  const isExactMatch = original.trim() === userInput.trim();

  return (
    <div className="w-full max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={`p-6 rounded-xl border-2 ${isExactMatch ? 'border-green-100 bg-green-50' : 'border-red-100 bg-red-50'}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-xl font-bold ${isExactMatch ? 'text-green-700' : 'text-red-700'}`}>
            {isExactMatch ? 'Perfect!' : 'Keep Trying!'}
          </h3>
          {isExactMatch && (
            <span className="text-4xl">🎉</span>
          )}
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">Correct Answer</p>
            <p className="text-lg text-gray-900 font-medium">{original}</p>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">Your Answer</p>
            <p className={`text-lg ${isExactMatch ? 'text-green-600' : 'text-red-600'}`}>
              {userInput}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full py-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all transform hover:scale-[1.02] font-bold shadow-lg hover:shadow-indigo-200"
      >
        Next Question →
      </button>
    </div>
  );
}
