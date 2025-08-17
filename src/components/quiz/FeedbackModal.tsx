"use client";

// Deutsch/English: Überarbeitetes Feedback-Modal mit modernem Design

import { CheckCircleIcon, XCircleIcon, InformationCircleIcon } from "@heroicons/react/24/outline";

export type FeedbackModalProps = {
  open: boolean;
  correct: boolean;
  onClose: () => void;
};

export default function FeedbackModal({ open, correct, onClose }: FeedbackModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className={`p-6 text-center ${
          correct ? 'bg-green-50' : 'bg-red-50'
        } rounded-t-2xl`}>
          <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
            correct ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {correct ? (
              <CheckCircleIcon className="w-8 h-8 text-green-600" />
            ) : (
              <XCircleIcon className="w-8 h-8 text-red-600" />
            )}
          </div>
          <h3 className={`text-xl font-bold ${
            correct ? 'text-green-800' : 'text-red-800'
          }`}>
            {correct ? 'Richtig!' : 'Leider falsch'}
          </h3>
          <p className={`text-sm mt-2 ${
            correct ? 'text-green-600' : 'text-red-600'
          }`}>
            {correct ? 'Gut gemacht!' : 'Versuch es nochmal'}
          </p>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg mb-4">
            <InformationCircleIcon className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <div className="text-sm text-gray-600">
              <p className="font-medium">Tipp:</p>
              <p>Lesen Sie die Fragen sorgfältig durch und wählen Sie die beste Antwort aus.</p>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={onClose}
            className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
              correct
                ? 'bg-green-600 text-white hover:bg-green-700 shadow-lg hover:shadow-xl'
                : 'bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-xl'
            } transform hover:-translate-y-0.5`}
          >
            {correct ? 'Nächste Frage' : 'Verstanden'}
          </button>
        </div>
      </div>
    </div>
  );
}


