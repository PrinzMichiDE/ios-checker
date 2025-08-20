"use client";

// Deutsch/English: Quiz-Seite mit modernem Design und monatlichen zufälligen Fragen
// English: Quiz page with modern design and monthly random questions

import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { 
  CheckCircleIcon, 
  XCircleIcon, 
  ClockIcon,
  CheckBadgeIcon,
  TrophyIcon,
  CalendarIcon,
  ChartBarIcon
} from "@heroicons/react/24/outline";
import QuizQuestion from "@/components/quiz/QuizQuestion";
import FeedbackModal from "@/components/quiz/FeedbackModal";
import QuizSummary from "@/components/quiz/QuizSummary";
import { useCsrf } from "@/hooks/useCsrf";

export default function QuizPage() {
  const { csrfHeader, isLoading: csrfLoading, error: csrfError, refreshToken, isValid: csrfValid, headerName } = useCsrf();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackCorrect, setFeedbackCorrect] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [allAnswers, setAllAnswers] = useState<Array<{
    questionId: number;
    selectedAnswers: string[];
    isCorrect: boolean;
    correctAnswers: string[];
  }>>([]);

  // Quiz-Daten abrufen
  const { data, isLoading, error } = useQuery({
    queryKey: ["quiz"],
    queryFn: async () => {
      const res = await fetch("/api/quiz");
      if (!res.ok) {
        if (res.status === 400) {
          const errorData = await res.json();
          if (errorData.error === "ALREADY_COMPLETED") {
            throw new Error("ALREADY_COMPLETED");
          }
        }
        throw new Error("Quiz konnte nicht geladen werden");
      }
      return res.json();
    },
    retry: false, // Nicht wiederholen bei 400-Fehlern
  });

  // Quiz-Ergebnis einreichen
  const submitMutation = useMutation({
    mutationFn: async (data: { fragenkatalogId: number; antworten: any[]; punkte: number }) => {
      // CSRF-Token validieren vor dem Submit
      if (!csrfValid) {
        console.warn("CSRF-Token nicht verfügbar, versuche neu zu laden...");
        const refreshed = await refreshToken();
        if (!refreshed) {
          throw new Error("CSRF-Token konnte nicht geladen werden. Bitte laden Sie die Seite neu.");
        }
      }

      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          ...csrfHeader,
          credentials: "include" // Cookies mitschicken
        },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        if (errorData.error === "CSRF_INVALID") {
          // CSRF-Fehler - Token neu laden und erneut versuchen
          console.warn("CSRF-Token ungültig, versuche neu zu laden...");
          const refreshed = await refreshToken();
          if (refreshed) {
            // Erneut versuchen mit neuem Token
            const retryRes = await fetch("/api/quiz/submit", {
              method: "POST",
              headers: { 
                "Content-Type": "application/json", 
                ...(await refreshToken() ? { [headerName]: await refreshToken() } : {}),
                credentials: "include"
              },
              body: JSON.stringify(data),
            });
            
            if (!retryRes.ok) {
              const retryErrorData = await retryRes.json();
              throw new Error(retryErrorData.error || "Fehler beim Einreichen des Quiz");
            }
            
            return retryRes.json();
          } else {
            throw new Error("CSRF-Token konnte nicht erneuert werden. Bitte laden Sie die Seite neu.");
          }
        }
        throw new Error(errorData.error || "Fehler beim Einreichen des Quiz");
      }
      return res.json();
    },
    onSuccess: (data) => {
      console.log("Quiz erfolgreich eingereicht:", data);
      setQuizCompleted(true);
    },
    onError: (error) => {
      console.error("Fehler beim Einreichen des Quiz:", error);
      // Hier könnte eine Fehlermeldung angezeigt werden
    },
  });

  // CSRF-Fehler anzeigen
  if (csrfError && !csrfLoading) {
    return (
      <div className="min-h-dvh bg-gradient-to-br from-red-50 via-white to-red-50 p-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
            <XCircleIcon className="w-10 h-10 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">CSRF-Token Fehler</h2>
          <p className="text-gray-600 mb-6">
            Der Sicherheitstoken konnte nicht geladen werden: {csrfError}
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={refreshToken}
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <CheckBadgeIcon className="w-5 h-5" />
              Erneut versuchen
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              Seite neu laden
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Berechnete Werte
  const catalog = data?.data;
  const questions = catalog?.fragen?.questions || [];
  const current = questions[index];
  const progress = ((index + 1) / questions.length) * 100;
  const isDone = index >= questions.length;

  // Antwort sammeln und zur nächsten Frage
  const handleNextQuestion = () => {
    if (current) {
      const correct = current.correct.map((c: number) => c.toString());
      const isCorrect = correct.length === selected.length && 
                       correct.every((x: string) => selected.includes(x));
      
      // Antwort zur Sammlung hinzufügen
      setAllAnswers(prev => [...prev, {
        questionId: current.id,
        selectedAnswers: selected,
        isCorrect: isCorrect,
        correctAnswers: correct
      }]);

      if (isCorrect) setCorrectCount((c) => c + 1);
      setFeedbackCorrect(isCorrect);
      setFeedbackOpen(true);
    }
  };

  // Quiz abschließen
  const handleFinishQuiz = () => {
    if (catalog) {
      // Alle Antworten für die API vorbereiten
      const apiAnswers = allAnswers.map(answer => ({
        questionId: answer.questionId,
        selectedAnswers: answer.selectedAnswers,
        isCorrect: answer.isCorrect,
        correctAnswers: answer.correctAnswers
      }));

      submitMutation.mutate({ 
        fragenkatalogId: catalog.id, 
        antworten: apiAnswers, 
        punkte: correctCount 
      });
    }
  };

  // Loading State
  if (isLoading) {
    return (
      <main className="min-h-dvh bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold text-gray-700">Quiz wird geladen...</h2>
            <p className="text-gray-500 mt-2">Bitte warten Sie einen Moment</p>
          </div>
        </div>
      </main>
    );
  }

  // Already Completed State
  if (error && (error.message === "ALREADY_COMPLETED" || error.message === "ALREADY_COMPLETED_TODAY")) {
    const isToday = error.message === "ALREADY_COMPLETED_TODAY";
    return (
      <main className="min-h-dvh bg-gradient-to-br from-green-50 to-emerald-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <div className="bg-green-100 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
              <CheckBadgeIcon className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-700">
              {isToday ? "Quiz für heute bereits abgeschlossen!" : "Quiz bereits abgeschlossen!"}
            </h2>
            <p className="text-gray-500 mt-2">
              {isToday 
                ? "Sie haben heute bereits alle Fragen beantwortet. Morgen gibt es neue Fragen für Sie."
                : "Sie haben dieses Quiz bereits erfolgreich absolviert."
              }
            </p>
            <div className="mt-6 bg-white rounded-lg p-6 max-w-md mx-auto">
              <h3 className="font-medium text-gray-900 mb-2">Ihr Ergebnis:</h3>
              <p className="text-sm text-gray-600">
                {isToday 
                  ? "Kommen Sie morgen wieder für neue Fragen!"
                  : "Sie können das Dashboard nutzen, um Ihre Ergebnisse einzusehen."
                }
              </p>
            </div>
            <div className="mt-6 space-x-4">
              <a
                href="/dashboard"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Zum Dashboard
              </a>
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Seite neu laden
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Quiz Completed State
  if (quizCompleted) {
    return (
      <main className="min-h-dvh bg-gradient-to-br from-emerald-50 to-green-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            {/* Erfolgs-Animation */}
            <div className="bg-emerald-100 rounded-full h-24 w-24 mx-auto mb-6 flex items-center justify-center animate-pulse">
              <TrophyIcon className="h-12 w-12 text-emerald-600" />
            </div>
            
            <h1 className="text-3xl font-bold text-gray-800 mb-4">🎉 Quiz erfolgreich abgeschlossen!</h1>
            <p className="text-lg text-gray-600 mb-8">
              Herzlichen Glückwunsch! Sie haben alle Fragen für heute beantwortet.
            </p>

            {/* Ergebnis-Zusammenfassung */}
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Ihr Ergebnis</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{questions.length}</div>
                  <div className="text-sm text-gray-500">Fragen beantwortet</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{correctCount}</div>
                  <div className="text-sm text-gray-500">Richtige Antworten</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">
                    {Math.round((correctCount / questions.length) * 100)}%
                  </div>
                  <div className="text-sm text-gray-500">Erfolgsquote</div>
                </div>
              </div>

              {/* Tägliche Info */}
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-center justify-center gap-2 text-blue-700">
                  <CalendarIcon className="h-5 w-5" />
                  <span className="font-medium">
                    Tägliche Quiz-Runde abgeschlossen
                  </span>
                </div>
                <p className="text-sm text-blue-600 text-center mt-1">
                  Nächste Fragen verfügbar ab morgen ({new Date(Date.now() + 24 * 60 * 60 * 1000).toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })})
                </p>
              </div>
            </div>

            {/* Aktions-Buttons */}
            <div className="space-x-4">
              <a
                href="/dashboard"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <ChartBarIcon className="h-5 w-5 mr-2" />
                Zum Dashboard
              </a>
              <button
                onClick={() => window.location.reload()}
                className="inline-flex items-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                <ClockIcon className="h-5 w-5 mr-2" />
                Seite neu laden
              </button>
            </div>

            {/* Zusätzliche Informationen */}
            <div className="mt-8 text-sm text-gray-500 max-w-md mx-auto">
              <p>
                Ihre Antworten wurden erfolgreich gespeichert und können von Führungskräften 
                im Dashboard eingesehen werden.
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Error State
  if (error) {
    return (
      <main className="min-h-dvh bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <div className="bg-red-100 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
              <XCircleIcon className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-700">Fehler beim Laden des Quiz</h2>
            <p className="text-gray-500 mt-2">Bitte versuchen Sie es später erneut</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Erneut versuchen
            </button>
          </div>
        </div>
      </main>
    );
  }

  // No Catalog State
  if (!catalog) {
    return (
      <main className="min-h-dvh bg-gradient-to-br from-gray-50 to-slate-100 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-20">
            <div className="bg-gray-200 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl">📝</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-700">Kein Fragenkatalog verfügbar</h2>
            <p className="text-gray-500 mt-2">Derzeit sind keine Quiz-Fragen verfügbar</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header mit Progress */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Täglicher Wissens-Check</h1>
              <p className="text-gray-600 mt-1">
                {catalog?.description || '15 zufällige Fragen für heute'} • {questions.length} Fragen
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <ClockIcon className="h-4 w-4" />
                <span>Frage {index + 1} von {questions.length}</span>
              </div>
              <div className="text-lg font-semibold text-blue-600">
                {Math.round(progress)}%
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          {/* Progress Steps */}
          <div className="flex justify-between mt-3 text-xs text-gray-500">
            {questions.map((_: any, qIndex: number) => (
              <div 
                key={qIndex}
                className={`flex items-center ${
                  qIndex < index ? 'text-green-600' : 
                  qIndex === index ? 'text-blue-600' : 'text-gray-400'
                }`}
              >
                {qIndex < index ? (
                  <CheckCircleIcon className="h-4 w-4 mr-1" />
                ) : (
                  <div className={`h-4 w-4 rounded-full border-2 mr-1 ${
                    qIndex === index ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
                  }`}></div>
                )}
                {qIndex + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Quiz Content */}
        {!!current && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <QuizQuestion
              question={current}
              selected={selected}
              onChange={setSelected}
              onNext={handleNextQuestion}
            />
          </div>
        )}

        {/* Feedback Modal */}
        <FeedbackModal
          open={feedbackOpen}
          correct={feedbackCorrect}
          onClose={() => {
            setFeedbackOpen(false);
            const nextIndex = index + 1;
            if (nextIndex < questions.length) {
              setIndex(nextIndex);
              setSelected([]);
            } else {
              // Quiz ist beendet, alle Antworten einreichen
              handleFinishQuiz();
            }
          }}
        />
      </div>
    </main>
  );
}


