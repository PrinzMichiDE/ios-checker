"use client";

// Deutsch/English: KPI-Übersicht für Dashboard

type OverviewSectionProps = {
  participants: number;
  avgScore: number;
};

export default function OverviewSection({ participants, avgScore }: OverviewSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-sm font-medium text-gray-500">Teilnehmer</h3>
        <p className="text-2xl font-semibold">{participants}</p>
      </div>
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-sm font-medium text-gray-500">Durchschnittlicher Score</h3>
        <p className="text-2xl font-semibold">{avgScore.toFixed(1)}%</p>
      </div>
    </div>
  );
}

