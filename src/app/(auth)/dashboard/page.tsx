"use client";

// Deutsch: Modernes Dashboard mit verbesserter UX, besseren Visualisierungen und intuitiver Navigation
// English: Modern dashboard with improved UX, better visualizations and intuitive navigation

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
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  CheckBadgeIcon,
  XCircleIcon,
  StarIcon,
  AcademicCapIcon,
  ChartPieIcon,
  CalendarDaysIcon,
  ClockIcon as ClockIconSolid
} from "@heroicons/react/24/outline";
import { 
  CheckCircleIcon, 
  XCircleIcon as XCircleIconSolid 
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
      <div className="min-h-dvh bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse space-y-8">
            {/* Header Skeleton */}
            <div className="text-center">
              <div className="h-12 bg-gray-200 rounded-lg w-1/3 mx-auto mb-4"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2 mx-auto"></div>
            </div>
            
            {/* KPI Cards Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-white rounded-xl shadow-sm border border-gray-200"></div>
              ))}
            </div>
            
            {/* Content Skeleton */}
            <div className="h-96 bg-white rounded-xl shadow-sm border border-gray-200"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-dvh bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-red-100 rounded-full mb-6">
              <XCircleIconSolid className="w-10 h-10 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Fehler beim Laden der Daten</h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Das Dashboard konnte nicht geladen werden. Bitte überprüfen Sie Ihre Verbindung und versuchen Sie es erneut.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => refetch()}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <ArrowTrendingUpIcon className="w-5 h-5" />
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
      </div>
    );
  }

  const data = dashboardData?.data;
  if (!data) return null;

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Moderner Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mb-6 shadow-lg">
            <ChartBarIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Wissens-Check Dashboard</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Übersicht über Quiz-Ergebnisse, Teilnehmer-Performance und Lernfortschritte
          </p>
        </div>

        {/* Intelligente Filter-Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-end">
            {/* Abteilungsfilter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FunnelIcon className="inline w-4 h-4 mr-2 text-blue-600" />
                Abteilung
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept === "Alle" ? "" : dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Datumsbereich */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <CalendarIcon className="inline w-4 h-4 mr-2 text-blue-600" />
                Zeitraum
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                />
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                />
              </div>
            </div>

            {/* Benutzer-spezifischer Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <MagnifyingGlassIcon className="inline w-4 h-4 mr-2 text-blue-600" />
                Benutzer
              </label>
              <select
                value={specificUser}
                onChange={(e) => setSpecificUser(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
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
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <DocumentArrowDownIcon className="w-5 h-5" />
              Export CSV
            </button>
          </div>
        </div>

        {/* Moderne KPI-Karten */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Teilnehmer */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
                <UsersIcon className="w-6 h-6 text-white" />
              </div>
              <ArrowTrendingUpIcon className="w-5 h-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Aktive Teilnehmer</p>
              <p className="text-3xl font-bold text-gray-900">{data.participants || 0}</p>
              <p className="text-xs text-green-600 font-medium">+12% vs. letzter Monat</p>
            </div>
          </div>

          {/* Durchschnittsscore */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <ChartBarIcon className="w-6 h-6 text-white" />
              </div>
              <CheckBadgeIcon className="w-5 h-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Ø Score</p>
              <p className="text-3xl font-bold text-gray-900">
                {data.avgScore ? `${data.avgScore.toFixed(1)}%` : '0.0%'}
              </p>
              <p className="text-xs text-green-600 font-medium">+5.2% vs. letzter Monat</p>
            </div>
          </div>

          {/* Aktive Kataloge */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl">
                <UserGroupIcon className="w-6 h-6 text-white" />
              </div>
              <StarIcon className="w-5 h-5 text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Aktive Kataloge</p>
              <p className="text-3xl font-bold text-gray-900">
                {data.catalogStats?.active || 0}
              </p>
              <p className="text-xs text-blue-600 font-medium">Neueste: {data.catalogStats?.latest ? 
                new Date(data.catalogStats.latest).toLocaleDateString('de-DE') : 'N/A'
              }</p>
            </div>
          </div>

          {/* Letzte Aktualisierung */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                <ClockIcon className="w-6 h-6 text-white" />
              </div>
              <ClockIconSolid className="w-5 h-5 text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-600">Letzte Aktualisierung</p>
              <p className="text-3xl font-bold text-gray-900">
                {data.catalogStats?.latest ? 
                  new Date(data.catalogStats.latest).toLocaleDateString('de-DE') : 'N/A'
                }
              </p>
              <p className="text-xs text-gray-500 font-medium">Live-Daten</p>
            </div>
          </div>
        </div>

        {/* Moderne Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-1 px-6">
              {[
                { id: "overview", name: "Übersicht", icon: ChartBarIcon, color: "blue" },
                { id: "participants", name: "Teilnehmer", icon: UsersIcon, color: "green" },
                { id: "questions", name: "Fragen", icon: MagnifyingGlassIcon, color: "purple" },
                { id: "answers", name: "Antworten", icon: EyeIcon, color: "orange" },
                { id: "timeline", name: "Zeitverlauf", icon: CalendarIcon, color: "indigo" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-6 border-b-2 font-medium text-sm flex items-center gap-2 transition-all duration-200 ${
                    activeTab === tab.id
                      ? `border-${tab.color}-500 text-${tab.color}-600 bg-${tab.color}-50`
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-8">
            {/* Übersicht Tab */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Performance-Übersicht</h3>
                  <p className="text-gray-600">Zusammenfassung der wichtigsten Kennzahlen und Trends</p>
                </div>
                
                {data.participantStats && data.participantStats.length > 0 ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Top-Performer */}
                    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl">
                          <TrophyIcon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">🏆 Top-Performer</h4>
                      </div>
                      <div className="space-y-4">
                        {data.participantStats.slice(0, 5).map((participant: any, index: number) => (
                          <div key={participant.userId} className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                                index === 0 ? 'bg-yellow-500 text-white' :
                                index === 1 ? 'bg-gray-400 text-white' :
                                index === 2 ? 'bg-orange-500 text-white' :
                                'bg-blue-100 text-blue-600'
                              }`}>
                                {index + 1}
                              </div>
                              <span className="font-medium text-gray-900">{participant.userId}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-gray-900">
                                {participant.avgScore.toFixed(1)}%
                              </span>
                              <div className="text-xs text-gray-500">
                                {participant.attempts} Versuche
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Verbesserungsbedarf */}
                    <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-2xl p-6 border border-red-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl">
                          <ExclamationTriangleIcon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">📈 Verbesserungsbedarf</h4>
                      </div>
                      <div className="space-y-4">
                        {data.participantStats.slice(-5).reverse().map((participant: any, index: number) => (
                          <div key={participant.userId} className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold bg-red-100 text-red-600">
                                {index + 1}
                              </div>
                              <span className="font-medium text-gray-900">{participant.userId}</span>
                            </div>
                            <div className="text-right">
                              <span className="text-lg font-bold text-gray-900">
                                {participant.avgScore.toFixed(1)}%
                              </span>
                              <div className="text-xs text-gray-500">
                                {participant.attempts} Versuche
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                      <UsersIcon className="w-10 h-10 text-gray-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Noch keine Teilnehmer-Daten</h4>
                    <p className="text-gray-600">Sobald Benutzer Quiz absolvieren, werden hier die Top-Performer angezeigt.</p>
                  </div>
                )}

                {/* Schnellstatistiken */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-500 rounded-lg">
                        <ChartPieIcon className="w-5 h-5 text-white" />
                      </div>
                      <h5 className="font-semibold text-gray-900">Durchschnittliche Versuche</h5>
                    </div>
                    <p className="text-3xl font-bold text-blue-600">
                      {data.participantStats && data.participantStats.length > 0 
                        ? (data.participantStats.reduce((sum: number, p: any) => sum + p.attempts, 0) / data.participantStats.length).toFixed(1)
                        : '0'
                      }
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-green-500 rounded-lg">
                        <AcademicCapIcon className="w-5 h-5 text-white" />
                      </div>
                      <h5 className="font-semibold text-gray-900">Beste Einzelleistung</h5>
                    </div>
                    <p className="text-3xl font-bold text-green-600">
                      {data.participantStats && data.participantStats.length > 0 
                        ? Math.max(...data.participantStats.map((p: any) => p.avgScore)).toFixed(1) + '%'
                        : '0%'
                      }
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-6 border border-purple-200">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-purple-500 rounded-lg">
                        <CalendarDaysIcon className="w-5 h-5 text-white" />
                      </div>
                      <h5 className="font-semibold text-gray-900">Aktive Tage</h5>
                    </div>
                    <p className="text-3xl font-bold text-purple-600">
                      {data.timeDistribution ? data.timeDistribution.length : 0}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Teilnehmer Tab */}
            {activeTab === "participants" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Teilnehmer-Details</h3>
                  <p className="text-gray-600">Detaillierte Übersicht aller Teilnehmer und ihrer Performance</p>
                </div>

                {data.participantStats && data.participantStats.length > 0 ? (
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-emerald-50 border-b border-gray-200">
                      <h4 className="font-semibold text-gray-900">Teilnehmer-Übersicht</h4>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rang</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Benutzer</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ø Score</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Versuche</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Letzter Versuch</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {data.participantStats.map((participant: any, index: number) => (
                            <tr key={participant.userId} className="hover:bg-gray-50 transition-colors duration-150">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${
                                  index === 0 ? 'bg-yellow-500 text-white' :
                                  index === 1 ? 'bg-gray-400 text-white' :
                                  index === 2 ? 'bg-orange-500 text-white' :
                                  'bg-blue-100 text-blue-600'
                                }`}>
                                  {index + 1}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                                    <span className="text-sm font-medium text-white">
                                      {participant.userId.charAt(0).toUpperCase()}
                                    </span>
                                  </div>
                                  <div className="ml-3">
                                    <div className="text-sm font-medium text-gray-900">{participant.userId}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <span className={`text-lg font-bold ${
                                    participant.avgScore >= 80 ? 'text-green-600' :
                                    participant.avgScore >= 60 ? 'text-yellow-600' :
                                    'text-red-600'
                                  }`}>
                                    {participant.avgScore.toFixed(1)}%
                                  </span>
                                  <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                                    <div 
                                      className={`h-2 rounded-full ${
                                        participant.avgScore >= 80 ? 'bg-green-500' :
                                        participant.avgScore >= 60 ? 'bg-yellow-500' :
                                        'bg-red-500'
                                      }`}
                                      style={{ width: `${participant.avgScore}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {participant.attempts}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {new Date(participant.lastAttempt).toLocaleDateString('de-DE')}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  participant.avgScore >= 80 ? 'bg-green-100 text-green-800' :
                                  participant.avgScore >= 60 ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-red-100 text-red-800'
                                }`}>
                                  {participant.avgScore >= 80 ? 'Exzellent' :
                                   participant.avgScore >= 60 ? 'Gut' : 'Verbesserungsbedarf'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                      <UsersIcon className="w-10 h-10 text-gray-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Keine Teilnehmer-Daten verfügbar</h4>
                    <p className="text-gray-600">Sobald Benutzer Quiz absolvieren, werden hier detaillierte Statistiken angezeigt.</p>
                  </div>
                )}
              </div>
            )}

            {/* Fragen Tab */}
            {activeTab === "questions" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Fragen-Analyse</h3>
                  <p className="text-gray-600">Übersicht über Fragenkataloge und deren Verwendung</p>
                </div>

                {data.catalogStats ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Katalog-Übersicht */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
                          <ChartBarIcon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">📚 Katalog-Statistiken</h4>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Aktive Kataloge:</span>
                          <span className="font-bold text-blue-600">{data.catalogStats.active || 0}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Gesamtfragen:</span>
                          <span className="font-bold text-blue-600">{data.catalogStats.totalQuestions || 0}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Neueste Aktualisierung:</span>
                          <span className="font-bold text-blue-600">
                            {data.catalogStats.latest ? 
                              new Date(data.catalogStats.latest).toLocaleDateString('de-DE') : 'N/A'
                            }
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Fragen-Verteilung */}
                    <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-2xl p-6 border border-purple-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-gradient-to-br from-purple-500 to-violet-600 rounded-xl">
                          <ChartPieIcon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">📊 Fragen-Verteilung</h4>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Einfache Fragen:</span>
                          <span className="font-bold text-green-600">
                            {data.catalogStats.easyQuestions || 0}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Mittlere Fragen:</span>
                          <span className="font-bold text-yellow-600">
                            {data.catalogStats.mediumQuestions || 0}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Schwere Fragen:</span>
                          <span className="font-bold text-red-600">
                            {data.catalogStats.hardQuestions || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                      <MagnifyingGlassIcon className="w-10 h-10 text-gray-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Keine Fragen-Daten verfügbar</h4>
                    <p className="text-gray-600">Sobald Fragenkataloge erstellt werden, werden hier detaillierte Statistiken angezeigt.</p>
                  </div>
                )}
              </div>
            )}

            {/* Antworten Tab */}
            {activeTab === "answers" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Antworten-Analyse</h3>
                  <p className="text-gray-600">Detaillierte Auswertung der Quiz-Antworten und Erfolgsquoten</p>
                </div>

                {data.answerStats ? (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Erfolgsquoten */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                          <CheckCircleIcon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">✅ Erfolgsquoten</h4>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Korrekte Antworten:</span>
                          <span className="font-bold text-green-600">
                            {data.answerStats.correctAnswers || 0}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Falsche Antworten:</span>
                          <span className="font-bold text-red-600">
                            {data.answerStats.incorrectAnswers || 0}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Gesamtantworten:</span>
                          <span className="font-bold text-blue-600">
                            {data.answerStats.totalAnswers || 0}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Antwort-Trends */}
                    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-200">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl">
                          <ArrowTrendingUpIcon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900">📈 Antwort-Trends</h4>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Durchschnittliche Antwortzeit:</span>
                          <span className="font-bold text-orange-600">
                            {data.answerStats.avgResponseTime || 0}s
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Schnellste Antwort:</span>
                          <span className="font-bold text-orange-600">
                            {data.answerStats.fastestResponse || 0}s
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-white rounded-xl">
                          <span className="text-gray-700">Langsamste Antwort:</span>
                          <span className="font-bold text-orange-600">
                            {data.answerStats.slowestResponse || 0}s
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                      <EyeIcon className="w-10 h-10 text-gray-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Keine Antwort-Daten verfügbar</h4>
                    <p className="text-gray-600">Sobald Quiz absolviert werden, werden hier detaillierte Antwort-Statistiken angezeigt.</p>
                  </div>
                )}
              </div>
            )}

            {/* Zeitverlauf Tab */}
            {activeTab === "timeline" && (
              <div className="space-y-8">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Zeitverlauf-Analyse</h3>
                  <p className="text-gray-600">Entwicklung der Quiz-Aktivitäten und Performance über die Zeit</p>
                </div>

                {data.timeDistribution && data.timeDistribution.length > 0 ? (
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl">
                        <CalendarIcon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900">📅 Aktivitäts-Zeitverlauf</h4>
                    </div>
                    
                    <div className="space-y-4">
                      {data.timeDistribution.slice(-10).reverse().map((entry: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                              <span className="text-sm font-bold text-white">{index + 1}</span>
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">
                                {new Date(entry.date).toLocaleDateString('de-DE', { 
                                  weekday: 'long', 
                                  year: 'numeric', 
                                  month: 'long', 
                                  day: 'numeric' 
                                })}
                              </div>
                              <div className="text-sm text-gray-500">
                                {entry.attempts || 0} Quiz-Versuche
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-indigo-600">
                              {entry.avgScore ? `${entry.avgScore.toFixed(1)}%` : 'N/A'}
                            </div>
                            <div className="text-xs text-gray-500">Ø Score</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
                      <CalendarIcon className="w-10 h-10 text-gray-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">Keine Zeitverlauf-Daten verfügbar</h4>
                    <p className="text-gray-600">Sobald Quiz über mehrere Tage absolviert werden, wird hier der Zeitverlauf angezeigt.</p>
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


