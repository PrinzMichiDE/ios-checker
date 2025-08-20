"use client";

// Deutsch: Moderne SAML-Konfiguration mit verbesserter Usability, Validierung und Benutzerführung
// English: Modern SAML configuration with improved usability, validation and user guidance

import { useEffect, useState } from "react";
import { useCsrf } from "@/hooks/useCsrf";
import { 
  ShieldCheckIcon, 
  SaveIcon, 
  RotateCcwIcon, 
  InfoIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  EyeIcon,
  EyeOffIcon
} from "lucide-react";

type Config = { 
  enabled?: boolean; 
  entrypoint?: string|null; 
  issuer?: string|null; 
  cert?: string|null; 
  groupMapping?: string|null;
  autoSync?: boolean;
  syncInterval?: number;
};

type ValidationErrors = {
  entrypoint?: string;
  issuer?: string;
  cert?: string;
  groupMapping?: string;
};

export default function SamlManager() {
  const { csrfHeader } = useCsrf();
  const [cfg, setCfg] = useState<Config>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string|null>(null);
  const [success, setSuccess] = useState<string|null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [showCert, setShowCert] = useState(false);
  const [showGroupMapping, setShowGroupMapping] = useState(false);

  async function load() {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch('/api/admin/saml/config');
      const data = await res.json();
      
      if (res.ok) {
        setCfg(data.data || {});
        setSuccess('SAML-Konfiguration erfolgreich geladen');
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(data?.error || 'Fehler beim Laden der SAML-Konfiguration');
      }
    } catch (err) {
      setError('Netzwerkfehler beim Laden der Konfiguration');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  // Validierung der Eingaben
  const validateConfig = (): boolean => {
    const errors: ValidationErrors = {};
    
    if (cfg.enabled) {
      if (!cfg.entrypoint?.trim()) {
        errors.entrypoint = 'Entrypoint-URL ist erforderlich wenn SAML aktiviert ist';
      } else if (!cfg.entrypoint.startsWith('https://')) {
        errors.entrypoint = 'Entrypoint muss HTTPS verwenden';
      }
      
      if (!cfg.issuer?.trim()) {
        errors.issuer = 'Issuer ist erforderlich wenn SAML aktiviert ist';
      }
      
      if (!cfg.cert?.trim()) {
        errors.cert = 'Zertifikat ist erforderlich wenn SAML aktiviert ist';
      } else if (!cfg.cert.includes('-----BEGIN CERTIFICATE-----')) {
        errors.cert = 'Ungültiges Zertifikat-Format (PEM erwartet)';
      }
      
      if (cfg.groupMapping?.trim()) {
        try {
          JSON.parse(cfg.groupMapping);
        } catch {
          errors.groupMapping = 'Gruppen-Mapping muss gültiges JSON sein';
        }
      }
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  async function save() {
    if (!validateConfig()) {
      setError('Bitte beheben Sie die Validierungsfehler');
      return;
    }

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);
      
      const res = await fetch('/api/admin/saml/config', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json', ...csrfHeader }, 
        body: JSON.stringify(cfg)
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setSuccess('SAML-Konfiguration erfolgreich gespeichert');
        setTimeout(() => setSuccess(null), 5000);
      } else {
        setError(data?.error || 'Fehler beim Speichern der Konfiguration');
      }
    } catch (err) {
      setError('Netzwerkfehler beim Speichern');
    } finally {
      setSaving(false);
    }
  }

  async function syncNow() {
    try {
      setSyncing(true);
      setError(null);
      setSuccess(null);
      
      const res = await fetch('/api/admin/saml/sync', { 
        method: 'POST', 
        headers: { 'Content-Type':'application/json', ...csrfHeader } 
      });
      
      const data = await res.json();
      
      if (res.ok) {
        const groupsMapped = data?.data?.groupsMapped ?? 0;
        const usersMapped = data?.data?.usersMapped ?? 0;
        setSuccess(`Synchronisierung erfolgreich: ${groupsMapped} Gruppen, ${usersMapped} Benutzer synchronisiert`);
        setTimeout(() => setSuccess(null), 5000);
      } else {
        setError(data?.error || 'Fehler bei der Synchronisierung');
      }
    } catch (err) {
      setError('Netzwerkfehler bei der Synchronisierung');
    } finally {
      setSyncing(false);
    }
  }

  const resetToDefaults = () => {
    if (confirm('Möchten Sie alle Einstellungen auf Standardwerte zurücksetzen?')) {
      setCfg({
        enabled: false,
        entrypoint: '',
        issuer: '',
        cert: '',
        groupMapping: '',
        autoSync: false,
        syncInterval: 3600
      });
      setValidationErrors({});
      setError(null);
      setSuccess(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <ShieldCheckIcon className="w-5 h-5 text-blue-600" />
              SAML-Konfiguration
            </h3>
            <p className="text-sm text-gray-600">
              Konfigurieren Sie SAML für Single Sign-On mit Azure Entra ID oder anderen IdPs
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={resetToDefaults}
              className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              Standardwerte
            </button>
            <button
              onClick={syncNow}
              disabled={syncing || !cfg.enabled}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <RotateCcwIcon className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Synchronisiere...' : 'Jetzt synchronisieren'}
            </button>
          </div>
        </div>

        {/* Status-Anzeige */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`border rounded-lg p-4 ${cfg.enabled ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
            <div className="flex items-center gap-2">
              {cfg.enabled ? (
                <CheckCircleIcon className="w-5 h-5 text-green-600" />
              ) : (
                <AlertTriangleIcon className="w-5 h-5 text-gray-400" />
              )}
              <div>
                <div className="font-medium text-sm">
                  {cfg.enabled ? 'SAML aktiviert' : 'SAML deaktiviert'}
                </div>
                <div className="text-xs text-gray-500">
                  {cfg.enabled ? 'Single Sign-On verfügbar' : 'Lokale Anmeldung'}
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-sm font-medium text-blue-700">Auto-Sync</div>
            <div className="text-xs text-blue-600">
              {cfg.autoSync ? `Alle ${cfg.syncInterval || 3600}s` : 'Deaktiviert'}
            </div>
          </div>
          
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <div className="text-sm font-medium text-purple-700">Letzte Synchronisierung</div>
            <div className="text-xs text-purple-600">
              {cfg.enabled ? 'Verfügbar' : 'Nicht verfügbar'}
            </div>
          </div>
        </div>
      </div>

      {/* Erfolgs- und Fehlermeldungen */}
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-800">
            <CheckCircleIcon className="w-5 h-5" />
            {success}
          </div>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-red-800">
            <AlertTriangleIcon className="w-5 h-5" />
            {error}
          </div>
        </div>
      )}

      {/* SAML-Konfiguration */}
      <div className="bg-white rounded-lg border p-6">
        <h4 className="text-lg font-semibold mb-4">SAML-Einstellungen</h4>
        
        <div className="space-y-6">
          {/* Aktivierung */}
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <label className="flex items-center gap-2 font-medium">
                <input
                  type="checkbox"
                  checked={!!cfg.enabled}
                  onChange={(e) => setCfg({...cfg, enabled: e.target.checked})}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                SAML aktivieren
              </label>
              <p className="text-sm text-gray-600 mt-1">
                Aktiviert Single Sign-On über SAML-Provider
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium">
                {cfg.enabled ? 'Aktiviert' : 'Deaktiviert'}
              </div>
              <div className="text-xs text-gray-500">
                {cfg.enabled ? 'SSO verfügbar' : 'Lokale Anmeldung'}
              </div>
            </div>
          </div>

          {/* Entrypoint */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              SAML Entrypoint URL
              <span className="text-red-500 ml-1">*</span>
              <div className="inline-flex items-center ml-2 text-gray-400">
                <InfoIcon className="w-4 h-4" />
                <span className="ml-1 text-xs">SSO-URL des IdP (z.B. Azure Entra ID)</span>
              </div>
            </label>
            <input
              className={`block w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                validationErrors.entrypoint ? 'border-red-300' : 'border-gray-300'
              }`}
              value={cfg.entrypoint || ''}
              onChange={(e) => setCfg({...cfg, entrypoint: e.target.value})}
              placeholder="https://login.microsoftonline.com/tenant-id/saml2"
              disabled={!cfg.enabled}
            />
            {validationErrors.entrypoint && (
              <p className="text-red-600 text-sm mt-1">{validationErrors.entrypoint}</p>
            )}
          </div>

          {/* Issuer */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Entity ID / Issuer
              <span className="text-red-500 ml-1">*</span>
              <div className="inline-flex items-center ml-2 text-gray-400">
                <InfoIcon className="w-4 h-4" />
                <span className="ml-1 text-xs">Eindeutige ID Ihrer Anwendung</span>
              </div>
            </label>
            <input
              className={`block w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                validationErrors.issuer ? 'border-red-300' : 'border-gray-300'
              }`}
              value={cfg.issuer || ''}
              onChange={(e) => setCfg({...cfg, issuer: e.target.value})}
              placeholder="https://your-app.com"
              disabled={!cfg.enabled}
            />
            {validationErrors.issuer && (
              <p className="text-red-600 text-sm mt-1">{validationErrors.issuer}</p>
            )}
          </div>

          {/* Zertifikat */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              IdP-Zertifikat (PEM)
              <span className="text-red-500 ml-1">*</span>
              <div className="inline-flex items-center ml-2 text-gray-400">
                <InfoIcon className="w-4 h-4" />
                <span className="ml-1 text-xs">Öffentliches Zertifikat des IdP</span>
              </div>
            </label>
            <div className="relative">
              <textarea
                className={`block w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm ${
                  validationErrors.cert ? 'border-red-300' : 'border-gray-300'
                }`}
                rows={8}
                value={cfg.cert || ''}
                onChange={(e) => setCfg({...cfg, cert: e.target.value})}
                placeholder="-----BEGIN CERTIFICATE-----&#10;MIIE...&#10;-----END CERTIFICATE-----"
                disabled={!cfg.enabled}
              />
              <button
                type="button"
                onClick={() => setShowCert(!showCert)}
                className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600"
                title={showCert ? 'Zertifikat ausblenden' : 'Zertifikat anzeigen'}
              >
                {showCert ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
              </button>
            </div>
            {validationErrors.cert && (
              <p className="text-red-600 text-sm mt-1">{validationErrors.cert}</p>
            )}
          </div>

          {/* Gruppen-Mapping */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gruppen-Mapping (JSON)
              <div className="inline-flex items-center ml-2 text-gray-400">
                <InfoIcon className="w-4 h-4" />
                <span className="ml-1 text-xs">IdP-Gruppen zu lokalen Rollen mappen</span>
              </div>
            </label>
            <div className="relative">
              <textarea
                className={`block w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm ${
                  validationErrors.groupMapping ? 'border-red-300' : 'border-gray-300'
                }`}
                rows={6}
                value={cfg.groupMapping || ''}
                onChange={(e) => setCfg({...cfg, groupMapping: e.target.value})}
                placeholder='{"Azure-Admin-Group": "admin", "Azure-Manager": "fuehrungskraft"}'
                disabled={!cfg.enabled}
              />
              <button
                type="button"
                onClick={() => setShowGroupMapping(!showGroupMapping)}
                className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600"
                title={showGroupMapping ? 'Mapping ausblenden' : 'Mapping anzeigen'}
              >
                {showGroupMapping ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
              </button>
            </div>
            {validationErrors.groupMapping && (
              <p className="text-red-600 text-sm mt-1">{validationErrors.groupMapping}</p>
            )}
            <p className="text-xs text-gray-500 mt-1">
              Format: {"{"}"IdP-Gruppenname": "lokale-rolle"{"}"}
            </p>
          </div>

          {/* Auto-Sync Einstellungen */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 font-medium">
                <input
                  type="checkbox"
                  checked={!!cfg.autoSync}
                  onChange={(e) => setCfg({...cfg, autoSync: e.target.checked})}
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  disabled={!cfg.enabled}
                />
                Automatische Synchronisierung
              </label>
              <p className="text-sm text-gray-600 mt-1">
                Regelmäßige Synchronisierung von Gruppen und Benutzern
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Synchronisierungsintervall (Sekunden)
              </label>
              <input
                type="number"
                min="300"
                max="86400"
                className="block w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={cfg.syncInterval || 3600}
                onChange={(e) => setCfg({...cfg, syncInterval: parseInt(e.target.value) || 3600})}
                disabled={!cfg.enabled || !cfg.autoSync}
              />
              <p className="text-xs text-gray-500 mt-1">
                Mindestens 5 Minuten (300s), maximal 24 Stunden (86400s)
              </p>
            </div>
          </div>
        </div>

        {/* Speichern Button */}
        <div className="flex justify-end pt-6 border-t mt-6">
          <button
            onClick={save}
            disabled={saving || !cfg.enabled}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <SaveIcon className="w-4 h-4" />
            {saving ? 'Speichere...' : 'Konfiguration speichern'}
          </button>
        </div>
      </div>

      {/* Hilfe und Dokumentation */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-blue-800 mb-3 flex items-center gap-2">
                          <InfoIcon className="w-5 h-5" />
                Hilfe & Dokumentation
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
          <div>
            <h5 className="font-medium mb-2">Azure Entra ID Setup:</h5>
            <ul className="space-y-1 text-xs">
              <li>• Enterprise-Anwendung in Azure registrieren</li>
              <li>• SAML als SSO-Methode konfigurieren</li>
              <li>• Reply URL: https://your-app.com/api/auth/callback/saml</li>
              <li>• Zertifikat und Metadata herunterladen</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium mb-2">Gruppen-Mapping:</h5>
            <ul className="space-y-1 text-xs">
              <li>• Lokale Rollen: admin, fuehrungskraft, iso-auditor, mitarbeiter</li>
              <li>• Azure-Gruppen-IDs oder -Namen verwenden</li>
              <li>• JSON-Format: {"{"}"Azure-Gruppe": "lokale-rolle"{"}"}</li>
              <li>• Leere Mapping = alle Benutzer als mitarbeiter</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


