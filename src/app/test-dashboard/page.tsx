"use client";

// Deutsch/English: Test-Seite für Dashboard-Diagnose
// English: Test page for dashboard diagnosis

import { useState, useEffect } from 'react';

export default function TestDashboardPage() {
  const [debugData, setDebugData] = useState<any>(null);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Debug-API aufrufen
        const debugRes = await fetch('/api/debug-dashboard');
        const debugData = await debugRes.json();
        setDebugData(debugData);
        
        // Dashboard-API aufrufen (ohne Auth für Test)
        try {
          const dashboardRes = await fetch('/api/dashboard');
          const dashboardData = await dashboardRes.json();
          setDashboardData(dashboardData);
        } catch (dashboardError) {
          console.log("Dashboard API Fehler (erwartet ohne Auth):", dashboardError);
        }
        
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unbekannter Fehler');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Lade Test-Daten...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center text-red-600">
          <h2 className="text-xl font-semibold mb-2">Fehler</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Test & Diagnose</h1>
        
        {/* Debug-Daten */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Debug-Daten</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-blue-50 p-4 rounded">
              <h3 className="font-medium text-blue-900">Benutzer</h3>
              <p className="text-2xl font-bold text-blue-600">{debugData?.debug?.tableCounts?.userCount || 0}</p>
            </div>
            <div className="bg-green-50 p-4 rounded">
              <h3 className="font-medium text-green-900">Quiz-Ergebnisse</h3>
              <p className="text-2xl font-bold text-green-600">{debugData?.debug?.tableCounts?.resultCount || 0}</p>
            </div>
            <div className="bg-purple-50 p-4 rounded">
              <h3 className="font-medium text-purple-900">Fragenkataloge</h3>
              <p className="text-2xl font-bold text-purple-600">{debugData?.debug?.tableCounts?.catalogCount || 0}</p>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-medium text-gray-900 mb-2">Aktueller Fragenkatalog</h3>
            <p><strong>ID:</strong> {debugData?.debug?.currentCatalog?.id}</p>
            <p><strong>Erstellt:</strong> {debugData?.debug?.currentCatalog?.erstellungsdatum}</p>
            <p><strong>Fragen:</strong> {debugData?.debug?.currentCatalog?.questionsCount}</p>
          </div>
        </div>

        {/* Dashboard-Daten */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Dashboard-Daten</h2>
          {dashboardData ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded">
                  <h3 className="font-medium text-blue-900">Teilnehmer</h3>
                  <p className="text-2xl font-bold text-blue-600">{dashboardData?.data?.participants || 0}</p>
                </div>
                <div className="bg-green-50 p-4 rounded">
                  <h3 className="font-medium text-green-900">Ø Score</h3>
                  <p className="text-2xl font-bold text-green-600">{dashboardData?.data?.avgScore || 0}%</p>
                </div>
                <div className="bg-purple-50 p-4 rounded">
                  <h3 className="font-medium text-purple-900">Teilnehmer-Statistiken</h3>
                  <p className="text-2xl font-bold text-purple-600">{dashboardData?.data?.participantStats?.length || 0}</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-4 rounded">
                <h3 className="font-medium text-gray-900 mb-2">Dashboard-Status</h3>
                <p className="text-green-600">✅ Dashboard funktioniert!</p>
                <p><strong>Teilnehmer:</strong> {dashboardData?.data?.participants}</p>
                <p><strong>Durchschnittsscore:</strong> {dashboardData?.data?.avgScore}%</p>
                <p><strong>Fragenkatalog-ID:</strong> {dashboardData?.data?.currentCatalog?.id}</p>
                <p><strong>Fragen im Katalog:</strong> {dashboardData?.data?.currentCatalog?.questions?.length}</p>
              </div>
            </div>
          ) : (
            <div className="bg-yellow-50 p-4 rounded">
              <h3 className="font-medium text-yellow-900 mb-2">Dashboard-Status</h3>
              <p className="text-yellow-700">⚠️ Dashboard-API konnte nicht geladen werden (Auth erforderlich)</p>
              <p className="text-sm text-yellow-600 mt-2">
                Das ist normal - das Dashboard benötigt eine authentifizierte Sitzung.
              </p>
            </div>
          )}
        </div>

        {/* Aktuelle Quiz-Ergebnisse */}
        <div className="bg-white rounded-lg shadow p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Aktuelle Quiz-Ergebnisse</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Benutzer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fragenkatalog</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Punkte</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Datum</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {debugData?.debug?.sampleResults?.map((result: any) => (
                  <tr key={result.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {result.userId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {result.fragenkatalogId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        result.punkte >= 3 ? 'bg-green-100 text-green-800' :
                        result.punkte >= 2 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {result.punkte} Punkte
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {new Date(result.datum).toLocaleDateString('de-DE')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

