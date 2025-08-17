"use client";

// Deutsch/English: Moderne Dashboard-Seite für Führungskräfte und ISO-Auditoren mit echten Daten

import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { 
  UsersIcon, 
  ChartBarIcon, 
  CalendarIcon, 
  MagnifyingGlassIcon,
  FunnelIcon,
  DocumentArrowDownIcon,
  EyeIcon,
  UserGroupIcon,
  ClockIcon,
  TrophyIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";
import { 
  CheckCircleIcon, 
  XCircleIcon 
} from "@heroicons/react/24/solid";

export default function DashboardPage() {
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    end: new Date().toISOString().split("T")[0],
  });
  const [specificUser, setSpecificUser] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  // Dashboard-Daten abrufen
  const { data: dashboardData, isLoading, error, refetch } = useQuery({
    queryKey: ["dashboard", selectedDepartment, dateRange, specificUser],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedDepartment) params.append("department", selectedDepartment);
      if (dateRange.start) params.append("startDate", dateRange.start);
      if (dateRange.end) params.append("endDate", dateRange.end);
      if (specificUser) params.append("user", specificUser);
      
      const res = await fetch(`/api/dashboard?${params.toString()}`);
      if (!res.ok) throw new Error("Dashboard-Daten konnten nicht abgerufen werden");
      return res.json();
    },
    refetchInterval: 300000, // Alle 5 Minuten aktualisieren
  });

  // Abteilungen (Platzhalter - würde mit echten Daten verknüpft)
  const departments = ["Alle", "IT", "HR", "Marketing", "Sales", "Finance", "Operations"];

  // Benutzer-Liste aus den Daten extrahieren
  const availableUsers = useMemo(() => {
    if (!dashboardData?.data?.participantStats) return [];
    return dashboardData.data.participantStats.map((p: any) => p.userId);
  }, [dashboardData]);

  // Export-Funktion
  const handleExport = () => {
    if (!dashboardData?.data) return;
    
    const csvContent = [
      "Benutzer,Durchschnittsscore,Anzahl Versuche,Letzter Versuch",
      ...dashboardData.data.participantStats.map((p: any) => 
        `${p.userId},${p.avgScore.toFixed(2)}%,${p.attempts},${new Date(p.lastAttempt).toLocaleDateString('de-DE')}`
      ),
    ].join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dashboard-export-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="min-h-dvh bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
            <div className="h-96 bg-gray-200 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-dvh bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <XCircleIcon className="mx-auto h-12 w-12 text-red-500 mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Fehler beim Laden der Daten</h2>
            <p className="text-gray-600 mb-4">Das Dashboard konnte nicht geladen werden.</p>
            <button
              onClick={() => refetch()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Erneut versuchen
            </button>
          </div>
        </div>
      </div>
    );
  }

  const data = dashboardData?.data;
  if (!data) return null;

  return (
    <div className="min-h-dvh bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Übersicht über Quiz-Ergebnisse und Teilnehmer-Performance</p>
        </div>

        {/* Filter-Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-end">
            {/* Abteilungsfilter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FunnelIcon className="inline w-4 h-4 mr-2" />
                Abteilung
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept === "Alle" ? "" : dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Datumsbereich */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <CalendarIcon className="inline w-4 h-4 mr-2" />
                Von
              </label>
              <input
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <CalendarIcon className="inline w-4 h-4 mr-2" />
                Bis
              </label>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Benutzer-spezifischer Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MagnifyingGlassIcon className="inline w-4 h-4 mr-2" />
                Bestimmter Benutzer
              </label>
              <select
                value={specificUser}
                onChange={(e) => setSpecificUser(e.target.value)}
                className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Alle Benutzer</option>
                {availableUsers.map((user: string) => (
                  <option key={user} value={user}>
                    {user}
                  </option>
                ))}
              </select>
            </div>

            {/* Export-Button */}
            <button
              onClick={handleExport}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <DocumentArrowDownIcon className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        {/* KPI-Karten */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <UsersIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Teilnehmer</p>
                <p className="text-2xl font-bold text-gray-900">{data.participants || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <ChartBarIcon className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Ø Score</p>
                <p className="text-2xl font-bold text-gray-900">
                  {data.avgScore ? `${data.avgScore.toFixed(1)}%` : '0.0%'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <UserGroupIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Aktive Kataloge</p>
                <p className="text-2xl font-bold text-gray-900">
                  {data.catalogStats?.active || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <ClockIcon className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Letzte Aktualisierung</p>
                <p className="text-2xl font-bold text-gray-900">
                  {data.catalogStats?.latest ? 
                    new Date(data.catalogStats.latest).toLocaleDateString('de-DE') : 
                    'N/A'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: "overview", name: "Übersicht", icon: ChartBarIcon },
                { id: "participants", name: "Teilnehmer", icon: UsersIcon },
                { id: "questions", name: "Fragen", icon: MagnifyingGlassIcon },
                { id: "answers", name: "Fragen & Antworten", icon: EyeIcon },
                { id: "timeline", name: "Zeitverlauf", icon: CalendarIcon }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Übersicht Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Performance-Übersicht</h3>
                
                {data.participantStats && data.participantStats.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Top-Performer */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                        <TrophyIcon className="w-5 h-5 text-yellow-500" />
                        Top-Performer
                      </h4>
                      <div className="space-y-2">
                        {data.participantStats.slice(0, 5).map((participant: any, index: number) => (
                          <div key={participant.userId} className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">{participant.userId}</span>
                            <span className="text-sm font-medium text-gray-900">
                              {participant.avgScore.toFixed(1)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Verbesserungsbedarf */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                        <ExclamationTriangleIcon className="w-5 h-5 text-orange-500" />
                        Verbesserungsbedarf
                      </h4>
                      <div className="space-y-2">
                        {data.participantStats.slice(-5).reverse().map((participant: any) => (
                          <div key={participant.userId} className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">{participant.userId}</span>
                            <span className="text-sm font-medium text-gray-900">
                              {participant.avgScore.toFixed(1)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <UsersIcon className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                    <p>Noch keine Teilnehmer-Daten verfügbar</p>
                  </div>
                )}
              </div>
            )}

            {/* Teilnehmer Tab */}
            {activeTab === "participants" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Teilnehmer-Details</h3>
                
                {data.participantStats && data.participantStats.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Benutzer
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Ø Score
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Versuche
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Letzter Versuch
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {data.participantStats.map((participant: any) => (
                          <tr key={participant.userId} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {participant.userId}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                participant.avgScore >= 80 ? 'bg-green-100 text-green-800' :
                                participant.avgScore >= 60 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {participant.avgScore.toFixed(1)}%
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {participant.attempts}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {new Date(participant.lastAttempt).toLocaleDateString('de-DE')}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {participant.avgScore >= 80 ? (
                                <CheckCircleIcon className="w-5 h-5 text-green-500" />
                              ) : (
                                <XCircleIcon className="w-5 h-5 text-red-500" />
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <UsersIcon className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                    <p>Noch keine Teilnehmer-Daten verfügbar</p>
                  </div>
                )}
              </div>
            )}

            {/* Fragen Tab */}
            {activeTab === "questions" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Fragen-Analyse</h3>
                
                {data.questionStats && data.questionStats.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Frage ID
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Erfolgsquote
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Antworten
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Teilnehmer
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {data.questionStats.map((question: any) => (
                          <tr key={question.questionId} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {question.questionId}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                question.correctRate >= 80 ? 'bg-green-100 text-green-800' :
                                question.correctRate >= 60 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {question.correctRate.toFixed(1)}%
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {question.totalAnswers}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {question.uniqueParticipants}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                    <p>Noch keine Fragen-Daten verfügbar</p>
                  </div>
                )}
              </div>
            )}

            {/* Fragen & Antworten Tab */}
            {activeTab === "answers" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Fragen & Antworten im Detail</h3>
                
                {data.currentCatalog?.questions && data.currentCatalog.questions.length > 0 ? (
                  <div className="space-y-6">
                    {data.currentCatalog.questions.map((question: any, questionIndex: number) => (
                      <div key={questionIndex} className="bg-gray-50 rounded-lg p-6">
                        <div className="mb-4">
                          <h4 className="text-lg font-medium text-gray-900 mb-2">
                            Frage {questionIndex + 1}: {question.question}
                          </h4>
                          <div className="text-sm text-gray-600 mb-3">
                            <span className="font-medium">Typ:</span> {question.type === 'single' ? 'Single Choice' : 'Multiple Choice'}
                          </div>
                          
                          {/* Antwortoptionen */}
                          <div className="space-y-2 mb-4">
                            {question.options.map((option: string, optionIndex: number) => (
                              <div key={optionIndex} className="flex items-center">
                                <span className="text-sm text-gray-700">
                                  {String.fromCharCode(65 + optionIndex)}. {option}
                                </span>
                              </div>
                            ))}
                          </div>
                          
                          {/* Korrekte Antworten */}
                          <div className="mb-4">
                            <span className="text-sm font-medium text-green-700">Korrekte Antworten:</span>
                            <div className="mt-1">
                              {Array.isArray(question.correctAnswer) 
                                ? question.correctAnswer.map((ans: number) => 
                                    <span key={ans} className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded text-xs mr-2">
                                      {String.fromCharCode(65 + ans)}
                                    </span>
                                  )
                                : <span className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                                    {String.fromCharCode(65 + question.correctAnswer)}
                                  </span>
                              }
                            </div>
                          </div>
                        </div>

                        {/* Teilnehmer-Antworten und Scores */}
                        {data.detailedAnswers && data.detailedAnswers.length > 0 ? (
                          <div className="border-t pt-4">
                            <h5 className="font-medium text-gray-900 mb-3">Teilnehmer-Antworten:</h5>
                            <div className="space-y-3">
                              {data.detailedAnswers.map((answer: any, answerIndex: number) => {
                                const questionAnswer = answer.antworten?.find((a: any) => a.questionId === questionIndex);
                                if (!questionAnswer) return null;
                                
                                return (
                                  <div key={answerIndex} className="bg-white rounded border p-3">
                                    <div className="flex justify-between items-start mb-2">
                                      <span className="font-medium text-gray-900">{answer.userId}</span>
                                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                        questionAnswer.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                      }`}>
                                        {questionAnswer.isCorrect ? 'Richtig' : 'Falsch'}
                                      </span>
                                    </div>
                                    
                                    <div className="text-sm text-gray-600">
                                      <span className="font-medium">Gegebene Antwort:</span>
                                      <div className="mt-1">
                                        {Array.isArray(questionAnswer.selectedAnswers) 
                                          ? questionAnswer.selectedAnswers.map((ans: number) => 
                                              <span key={ans} className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs mr-2">
                                                {String.fromCharCode(65 + ans)}
                                              </span>
                                            )
                                          : <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                                              {String.fromCharCode(65 + questionAnswer.selectedAnswers)}
                                            </span>
                                        }
                                      </div>
                                    </div>
                                    
                                    <div className="text-xs text-gray-500 mt-2">
                                      Beantwortet am: {new Date(answer.datum).toLocaleDateString('de-DE')}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-4 text-gray-500">
                            <p>Noch keine Antworten für diese Frage verfügbar</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                    <p>Keine Fragen im aktuellen Katalog verfügbar</p>
                  </div>
                )}
              </div>
            )}

            {/* Zeitverlauf Tab */}
            {activeTab === "timeline" && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-900">Zeitliche Verteilung</h3>
                
                {data.timeDistribution && data.timeDistribution.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Datum
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Teilnehmer
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Ø Score
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {data.timeDistribution.map((day: any) => (
                          <tr key={day.date} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {new Date(day.date).toLocaleDateString('de-DE')}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {day.count}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                day.avgScore >= 80 ? 'bg-green-100 text-green-800' :
                                day.avgScore >= 60 ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {day.avgScore.toFixed(1)}%
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <CalendarIcon className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                    <p>Noch keine Zeitverlaufs-Daten verfügbar</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


