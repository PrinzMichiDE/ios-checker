"use client";

// Deutsch/English: Überarbeitete Quiz-Frage-Komponente mit modernem Design

export type QuizQuestionProps = {
  question: { 
    id: number; 
    question: string; 
    options: string[]; 
    type: "single" | "multiple";
    correct: number[];
    explanation: string;
  };
  selected: string[];
  onChange: (next: string[]) => void;
  onNext: () => void;
};

export default function QuizQuestion({ question, selected, onChange, onNext }: QuizQuestionProps) {
  const isMultiple = question.type === "multiple";
  
  return (
    <div className="space-y-6">
      {/* Question Header */}
      <div className="text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-3">
          {isMultiple ? "Mehrfachauswahl" : "Einzelauswahl"}
        </div>
        <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
          {question.question}
        </h2>
      </div>

      {/* Answer Options */}
      <div className="space-y-3">
        {question.options.map((option, index) => {
          const optionId = index.toString();
          const isChecked = selected.includes(optionId);
          return (
            <label 
              key={optionId} 
              className={`block cursor-pointer transition-all duration-200 ${
                isChecked 
                  ? 'ring-2 ring-blue-500 ring-offset-2' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                isChecked 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {isMultiple ? (
                      <input
                        type="checkbox"
                        name={`q-${question.id}`}
                        value={optionId}
                        checked={isChecked}
                        onChange={() => {
                          onChange(isChecked ? selected.filter((s) => s !== optionId) : [...selected, optionId]);
                        }}
                        className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                      />
                    ) : (
                      <input
                        type="radio"
                        name={`q-${question.id}`}
                        value={optionId}
                        checked={isChecked}
                        onChange={() => {
                          onChange([optionId]);
                        }}
                        className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 focus:ring-2"
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <span className={`text-gray-700 font-medium ${
                      isChecked ? 'text-blue-800' : ''
                    }`}>
                      {option}
                    </span>
                  </div>
                  {isChecked && (
                    <div className="flex-shrink-0">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </label>
          );
        })}
      </div>

      {/* Next Button */}
      <div className="pt-4">
        <button 
          className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            selected.length === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
          }`}
          onClick={onNext}
          disabled={selected.length === 0}
        >
          {selected.length === 0 ? (
            'Bitte wählen Sie eine Antwort aus'
          ) : (
            <span className="flex items-center justify-center gap-2">
              Weiter
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          )}
        </button>
      </div>

      {/* Help Text */}
      <div className="text-center text-sm text-gray-500">
        {isMultiple ? (
          <p>Sie können mehrere Antworten auswählen</p>
        ) : (
          <p>Wählen Sie eine Antwort aus</p>
        )}
      </div>
    </div>
  );
}


