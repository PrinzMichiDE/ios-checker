"use client";

// Deutsch/English: Reports-Seite für ISO-Auditoren mit detaillierten Berichten
// English: Reports page for ISO auditors with detailed reports

import { useState, useEffect } from 'react';
import { 
  DocumentChartBarIcon, 
  DocumentTextIcon, 
  ChartBarIcon,
  CalendarIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

export default function ReportsPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  // Mock-Reports-Daten (würde später durch echte API ersetzt)
  const mockReports = [
    {
      id: 'monthly-security',
      title: 'Monatlicher Sicherheitsbericht',
      description: 'Übersicht über alle Sicherheitsvorfälle und Maßnahmen',
      type: 'security',
      frequency: 'monthly',
      lastGenerated: '2025-08-14',
      status: 'completed',
      size: '2.4 MB',
      sections: ['Vorfälle', 'Maßnahmen', 'Trends', 'Empfehlungen']
    },
    {
      id: 'quarterly-compliance',
      title: 'Vierteljährlicher Compliance-Bericht',
      description: 'ISO 27001 Compliance-Status und Verbesserungsmaßnahmen',
      type: 'compliance',
      frequency: 'quarterly',
      lastGenerated: '2025-07-01',
      status: 'completed',
      size: '4.1 MB',
      sections: ['Compliance-Status', 'Audit-Ergebnisse', 'Risiken', 'Aktionsplan']
    },
    {
      id: 'annual-audit',
      title: 'Jährlicher Audit-Bericht',
      description: 'Umfassender Bericht über alle Sicherheitsaudits',
      type: 'audit',
      frequency: 'annually',
      lastGenerated: '2025-01-15',
      status: 'completed',
      size: '8.7 MB',
      sections: ['Audit-Ergebnisse', 'Compliance-Score', 'Verbesserungen', 'Nächste Schritte']
    },
    {
      id: 'incident-report',
      title: 'Vorfälle-Bericht',
      description: 'Detaillierte Analyse aller Sicherheitsvorfälle',
      type: 'incident',
      frequency: 'on-demand',
      lastGenerated: '2025-08-10',
      status: 'completed',
      size: '1.8 MB',
      sections: ['Vorfälle', 'Ursachen', 'Auswirkungen', 'Gegenmaßnahmen']
    },
    {
      id: 'user-activity',
      title: 'Benutzeraktivitäts-Bericht',
      description: 'Überwachung der Benutzeraktivitäten und Zugriffe',
      type: 'monitoring',
      frequency: 'weekly',
      lastGenerated: '2025-08-12',
      status: 'completed',
      size: '3.2 MB',
      sections: ['Anmeldungen', 'Zugriffe', 'Verdächtige Aktivitäten', 'Trends']
    },
    {
      id: 'risk-assessment',
      title: 'Risikobewertung',
      description: 'Aktuelle Risikobewertung und -behandlung',
      type: 'risk',
      frequency: 'quarterly',
      lastGenerated: '2025-06-30',
      status: 'completed',
      size: '5.6 MB',
      sections: ['Risiko-Matrix', 'Behandlung', 'Überwachung', 'Review']
    }
  ];

  useEffect(() => {
    // Simuliere API-Aufruf
    setTimeout(() => {
      setReports(mockReports);
      setLoading(false);
    }, 1000);
  }, []);

  const getReportIcon = (type: string) => {
    switch (type) {
      case 'security':
        return <ShieldCheckIcon className="w-6 h-6 text-blue-600" />;
      case 'compliance':
        return <DocumentChartBarIcon className="w-6 h-6 text-green-600" />;
      case 'audit':
        return <ChartBarIcon className="w-6 h-6 text-purple-600" />;
      case 'incident':
        return <ExclamationTriangleIcon className="w-6 h-6 text-red-600" />;
      case 'monitoring':
        return <UserGroupIcon className="w-6 h-6 text-orange-600" />;
      case 'risk':
        return <ChartBarIcon className="w-6 h-6 text-indigo-600" />;
      default:
        return <DocumentTextIcon className="w-6 h-6 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case 'monthly':
        return 'bg-blue-100 text-blue-800';
      case 'quarterly':
        return 'bg-purple-100 text-purple-800';
      case 'annually':
        return 'bg-indigo-100 text-indigo-800';
      case 'weekly':
        return 'bg-green-100 text-green-800';
      case 'on-demand':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDownload = (reportId: string) => {
    // Simuliere Download
    console.log(`Downloading report: ${reportId}`);
    // Hier würde der echte Download-Link implementiert
  };

  const handleView = (reportId: string) => {
    setSelectedReport(selectedReport === reportId ? null : reportId);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Lade Berichte...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Berichte & Dokumentation</h1>
          <p className="text-gray-600">ISO 27001 Compliance-Berichte und Sicherheitsanalysen</p>
        </div>

        {/* KPI-Karten */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <DocumentTextIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Gesamt Berichte</p>
                <p className="text-2xl font-bold text-gray-900">{reports.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircleIcon className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Abgeschlossen</p>
                <p className="text-2xl font-bold text-gray-900">
                  {reports.filter(r => r.status === 'completed').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <CalendarIcon className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Letzte Woche</p>
                <p className="text-2xl font-bold text-gray-900">
                  {reports.filter(r => {
                    const lastWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
                    return new Date(r.lastGenerated) > lastWeek;
                  }).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <ChartBarIcon className="w-6 h-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Berichtstypen</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Set(reports.map(r => r.type)).size}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Berichte-Liste */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Verfügbare Berichte</h2>
            <p className="text-gray-600 mt-1">Wählen Sie einen Bericht aus, um ihn anzuzeigen oder herunterzuladen</p>
          </div>

          <div className="divide-y divide-gray-200">
            {reports.map((report) => (
              <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    {getReportIcon(report.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-medium text-gray-900">{report.title}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                          {report.status === 'completed' ? 'Abgeschlossen' : 
                           report.status === 'in-progress' ? 'In Bearbeitung' : 
                           report.status === 'failed' ? 'Fehlgeschlagen' : 'Unbekannt'}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getFrequencyColor(report.frequency)}`}>
                          {report.frequency === 'monthly' ? 'Monatlich' :
                           report.frequency === 'quarterly' ? 'Vierteljährlich' :
                           report.frequency === 'annually' ? 'Jährlich' :
                           report.frequency === 'weekly' ? 'Wöchentlich' :
                           report.frequency === 'on-demand' ? 'Bei Bedarf' : 'Unbekannt'}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-3">{report.description}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <CalendarIcon className="w-4 h-4" />
                          Zuletzt: {new Date(report.lastGenerated).toLocaleDateString('de-DE')}
                        </span>
                        <span className="flex items-center gap-1">
                          <DocumentTextIcon className="w-4 h-4" />
                          Größe: {report.size}
                        </span>
                      </div>

                      {/* Berichtsabschnitte */}
                      <div className="mt-3">
                        <p className="text-sm font-medium text-gray-700 mb-2">Berichtsabschnitte:</p>
                        <div className="flex flex-wrap gap-2">
                          {report.sections.map((section: string, index: number) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              {section}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => handleView(report.id)}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Bericht anzeigen"
                    >
                      <EyeIcon className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDownload(report.id)}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                      title="Bericht herunterladen"
                    >
                      <ArrowDownTrayIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Erweiterte Ansicht */}
                {selectedReport === report.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3">Berichtsdetails</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p><strong>Berichtstyp:</strong> {report.type}</p>
                          <p><strong>Häufigkeit:</strong> {report.frequency}</p>
                          <p><strong>Status:</strong> {report.status}</p>
                        </div>
                        <div>
                          <p><strong>Größe:</strong> {report.size}</p>
                          <p><strong>Zuletzt generiert:</strong> {new Date(report.lastGenerated).toLocaleDateString('de-DE')}</p>
                          <p><strong>Abschnitte:</strong> {report.sections.length}</p>
                        </div>
                      </div>
                      
                      <div className="mt-4">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                          Vollständigen Bericht herunterladen
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bericht generieren */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Neuen Bericht generieren</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Sicherheitsbericht</h4>
              <p className="text-sm text-gray-600 mb-3">Generiert einen aktuellen Sicherheitsbericht</p>
              <button className="w-full bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                Generieren
              </button>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Compliance-Report</h4>
              <p className="text-sm text-gray-600 mb-3">ISO 27001 Compliance-Status</p>
              <button className="w-full bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                Generieren
              </button>
            </div>
            
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Benutzeraktivität</h4>
              <p className="text-sm text-gray-600 mb-3">Überwachung der Benutzeraktivitäten</p>
              <button className="w-full bg-purple-600 text-white px-3 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm">
                Generieren
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

