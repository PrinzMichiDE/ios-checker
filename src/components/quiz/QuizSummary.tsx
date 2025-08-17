"use client";

// Deutsch/English: Zusammenfassung mit Score

type QuizSummaryProps = {
  total: number;
  correct: number;
  onRestart?: () => void;
};

export default function QuizSummary({ total, correct, onRestart }: QuizSummaryProps) {
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Zusammenfassung</h2>
      <p>
        {correct}/{total} korrekt ({percent}%)
      </p>
      <div className="space-x-2">
        {onRestart && (
          <button className="rounded border px-4 py-2" onClick={onRestart}>
            Erneut starten
          </button>
        )}
      </div>
    </div>
  );
}



