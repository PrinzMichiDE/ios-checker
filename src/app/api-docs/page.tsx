"use client";

// Deutsch/English: Swagger-UI für API-Dokumentation
// English: Swagger-UI for API documentation

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

// Dynamischer Import von Swagger-UI (Client-seitig)
const SwaggerUI = dynamic(() => import('swagger-ui-react'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
    </div>
  ),
});

// Swagger-UI CSS importieren
import 'swagger-ui-react/swagger-ui.css';

export default function ApiDocsPage() {
  const [spec, setSpec] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSpec = async () => {
      try {
        const response = await fetch('/api/docs');
        if (!response.ok) {
          throw new Error('API-Spezifikation konnte nicht geladen werden');
        }
        const data = await response.json();
        setSpec(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unbekannter Fehler');
      } finally {
        setLoading(false);
      }
    };

    fetchSpec();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">API-Dokumentation wird geladen...</h2>
          <p className="text-gray-500 mt-2">Bitte warten Sie einen Moment</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-100 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
            <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Fehler beim Laden der API-Dokumentation</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Erneut versuchen
          </button>
        </div>
      </div>
    );
  }

  if (!spec) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-yellow-100 rounded-full h-16 w-16 mx-auto mb-4 flex items-center justify-center">
            <svg className="h-8 w-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Keine API-Spezifikation verfügbar</h2>
          <p className="text-gray-600">Die API-Dokumentation konnte nicht geladen werden.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">ISO-Check API Dokumentation</h1>
          <p className="text-blue-100">
            Vollständige API-Referenz für die Wissens-Check-App mit ISO 27001 Compliance
          </p>
          <div className="mt-4 flex items-center gap-4 text-sm">
            <span className="bg-blue-500 px-2 py-1 rounded">Version {spec.info?.version || '1.0.0'}</span>
            <span className="bg-blue-500 px-2 py-1 rounded">OpenAPI {spec.openapi || '3.0.3'}</span>
          </div>
        </div>
      </div>

      {/* Swagger-UI */}
      <div className="max-w-7xl mx-auto">
        <SwaggerUI 
          spec={spec}
          docExpansion="list"
          defaultModelsExpandDepth={2}
          defaultModelExpandDepth={2}
          supportedSubmitMethods={['get', 'post', 'put', 'delete', 'patch']}
          tryItOutEnabled={true}
          persistAuthorization={true}
          oauth2RedirectUrl={typeof window !== 'undefined' ? `${window.location.origin}/api-docs` : undefined}
          requestInterceptor={(request: any) => {
            // Automatisch Authorization-Header hinzufügen wenn verfügbar
            const token = localStorage.getItem('auth-token');
            if (token) {
              request.headers.Authorization = `Bearer ${token}`;
            }
            return request;
          }}
          responseInterceptor={(response: any) => {
            // Response-Logging für Debugging
            console.log('API Response:', response);
            return response;
          }}
        />
      </div>

      {/* Footer */}
      <div className="bg-gray-50 border-t border-gray-200 p-6 mt-8">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <p>
            Diese API-Dokumentation wird automatisch aus dem Code generiert. 
            Für Fragen wenden Sie sich an das ISO-Check Team.
          </p>
          <div className="mt-2 text-sm">
            <a 
              href="/dashboard" 
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Zurück zum Dashboard
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


