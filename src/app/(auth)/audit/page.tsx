"use client";

// Deutsch/English: Audit-Seite für ISO-Auditoren mit detaillierten Sicherheitsprüfungen
// English: Audit page for ISO auditors with detailed security checks

import { useState, useEffect } from 'react';
import { 
  ShieldCheckIcon, 
  ExclamationTriangleIcon, 
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  DocumentTextIcon,
  UserGroupIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';

export default function AuditPage() {
  const [auditData, setAuditData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedAuditType, setSelectedAuditType] = useState('security');

  // Mock-Audit-Daten (würde später durch echte API ersetzt)
  const mockAuditData = {
    security: {
      title: "Sicherheits-Audit",
      description: "Überprüfung der Informationssicherheitsmaßnahmen",
      checks: [
        { id: 1, name: "Verschlüsselung aktiv", status: "passed", details: "AES-256 Verschlüsselung für sensible Daten" },
        { id: 2, name: "MFA aktiviert", status: "passed", details: "Multi-Faktor-Authentifizierung für alle Benutzer" },
        { id: 3, name: "Session-Timeout", status: "warning", details: "Session-Timeout auf 15 Minuten gesetzt" },
        { id: 4, name: "Backup-Verschlüsselung", status: "failed", details: "Backups werden unverschlüsselt gespeichert" }
      ]
    },
    compliance: {
      title: "ISO 27001 Compliance",
      description: "Überprüfung der ISO 27001 Konformität",
      checks: [
        { id: 1, name: "Risikobewertung", status: "passed", details: "Jährliche Risikobewertung durchgeführt" },
        { id: 2, name: "Schulungen", status: "passed", details: "Alle Mitarbeiter haben Sicherheitsschulungen absolviert" },
        { id: 3, name: "Incident-Response", status: "warning", details: "Incident-Response-Plan muss aktualisiert werden" },
        { id: 4, name: "Business Continuity", status: "failed", details: "Business Continuity Plan fehlt" }
      ]
    },
    access: {
      title: "Zugriffskontrolle",
      description: "Überprüfung der Benutzerberechtigungen und Zugriffe",
      checks: [
        { id: 1, name: "RBAC implementiert", status: "passed", details: "Rollenbasierte Zugriffskontrolle aktiv" },
        { id: 2, name: "Privileged Access", status: "passed", details: "Privilegierte Konten werden überwacht" },
        { id: 3, name: "Access Reviews", status: "warning", details: "Zugriffsberechtigungen werden vierteljährlich überprüft" },
        { id: 4, name: "Guest Accounts", status: "failed", details: "Gastkonten haben zu viele Berechtigungen" }
      ]
    }
  };

  useEffect(() => {
    // Simuliere API-Aufruf
    setTimeout(() => {
      setAuditData(mockAuditData);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />;
      case 'failed':
        return <XCircleIcon className="w-5 h-5 text-red-500" />;
      default:
        return <ClockIcon className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'passed':
        return 'bg-green-100 text-green-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Lade Audit-Daten...</p>
        </div>
      </div>
    );
  }

  const currentAudit = auditData[selectedAuditType];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sicherheits-Audit</h1>
          <p className="text-gray-600">Überprüfung der ISO 27001 Compliance und Sicherheitsmaßnahmen</p>
        </div>

        {/* Audit-Typ Auswahl */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Audit-Bereich auswählen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(auditData).map(([key, audit]: [string, any]) => (
              <button
                key={key}
                onClick={() => setSelectedAuditType(key)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedAuditType === key
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-left">
                  <h3 className="font-medium text-gray-900">{audit.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{audit.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Audit-Ergebnisse */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">{currentAudit.title}</h2>
              <p className="text-gray-600">{currentAudit.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium text-gray-700">ISO 27001 Audit</span>
            </div>
          </div>

          {/* Audit-Checks */}
          <div className="space-y-4">
            {currentAudit.checks.map((check: any) => (
              <div key={check.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    {getStatusIcon(check.status)}
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{check.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{check.details}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(check.status)}`}>
                    {check.status === 'passed' ? 'Bestanden' : 
                     check.status === 'warning' ? 'Warnung' : 
                     check.status === 'failed' ? 'Fehlgeschlagen' : 'Unbekannt'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Zusammenfassung */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Audit-Zusammenfassung</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircleIcon className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-900">Bestanden</span>
                </div>
                <p className="text-2xl font-bold text-green-600 mt-1">
                  {currentAudit.checks.filter((c: any) => c.status === 'passed').length}
                </p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="flex items-center gap-2">
                  <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600" />
                  <span className="font-medium text-yellow-900">Warnungen</span>
                </div>
                <p className="text-2xl font-bold text-yellow-600 mt-1">
                  {currentAudit.checks.filter((c: any) => c.status === 'warning').length}
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex items-center gap-2">
                  <XCircleIcon className="w-5 h-5 text-red-600" />
                  <span className="font-medium text-red-900">Fehlgeschlagen</span>
                </div>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {currentAudit.checks.filter((c: any) => c.status === 'failed').length}
                </p>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2">
                  <DocumentTextIcon className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-900">Gesamt</span>
                </div>
                <p className="text-2xl font-bold text-blue-600 mt-1">
                  {currentAudit.checks.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Empfehlungen */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Empfohlene Maßnahmen</h3>
          <div className="space-y-3">
            {currentAudit.checks.filter((c: any) => c.status !== 'passed').map((check: any) => (
              <div key={check.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <ExclamationTriangleIcon className="w-5 h-5 text-orange-500 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">{check.name}</p>
                  <p className="text-sm text-gray-600">Status: {check.status}</p>
                  <p className="text-sm text-gray-600 mt-1">{check.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

