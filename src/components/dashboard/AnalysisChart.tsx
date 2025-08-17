"use client";

// Deutsch/English: Chart-Komponente für Dashboard-Analysen

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

type ChartData = {
  question: string;
  correctRate: number;
  incorrectRate: number;
};

type AnalysisChartProps = {
  data: ChartData[];
  title: string;
};

export default function AnalysisChart({ data, title }: AnalysisChartProps) {
  return (
    <div className="bg-white rounded-lg border p-4 mb-6">
      <h3 className="text-lg font-medium mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="question" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="correctRate" fill="#10b981" name="Korrekt (%)" />
          <Bar dataKey="incorrectRate" fill="#ef4444" name="Falsch (%)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

