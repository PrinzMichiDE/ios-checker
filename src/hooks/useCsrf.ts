"use client";

// Deutsch: Client-Hook lädt CSRF-Token und liefert Header für Fetch
// English: Client hook loads CSRF token and returns header for fetch

import { useEffect, useState } from "react";

export function useCsrf() {
	const [token, setToken] = useState<string | null>(null);
	const [headerName, setHeaderName] = useState<string>("x-csrf-token");
	const [isLoading, setIsLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		let aborted = false;
		(async () => {
			try {
				setIsLoading(true);
				setError(null);
				
				const res = await fetch("/api/csrf", { 
					cache: "no-store",
					credentials: "include" // Cookies mitschicken
				});
				
				if (!res.ok) {
					throw new Error(`CSRF API Fehler: ${res.status}`);
				}
				
				const data = await res.json();
				
				if (!aborted) {
					if (data?.success && data?.data?.token) {
						setToken(data.data.token);
						setHeaderName(data.data.headerName || "x-csrf-token");
						console.log("CSRF-Token erfolgreich geladen");
					} else {
						throw new Error("Ungültige CSRF-API-Antwort");
					}
				}
			} catch (err) {
				if (!aborted) {
					const errorMsg = err instanceof Error ? err.message : "Unbekannter CSRF-Fehler";
					setError(errorMsg);
					console.error("CSRF-Token Fehler:", errorMsg);
				}
			} finally {
				if (!aborted) {
					setIsLoading(false);
				}
			}
		})();
		
		return () => { aborted = true; };
	}, []);

	// Token neu laden
	const refreshToken = async () => {
		try {
			setIsLoading(true);
			setError(null);
			
			const res = await fetch("/api/csrf", { 
				cache: "no-store",
				credentials: "include"
			});
			
			if (!res.ok) {
				throw new Error(`CSRF API Fehler: ${res.status}`);
			}
			
			const data = await res.json();
			
			if (data?.success && data?.data?.token) {
				setToken(data.data.token);
				setHeaderName(data.data.headerName || "x-csrf-token");
				console.log("CSRF-Token erfolgreich neu geladen");
				return true;
			} else {
				throw new Error("Ungültige CSRF-API-Antwort");
			}
		} catch (err) {
			const errorMsg = err instanceof Error ? err.message : "Unbekannter CSRF-Fehler";
			setError(errorMsg);
			console.error("CSRF-Token Refresh Fehler:", errorMsg);
			return false;
		} finally {
			setIsLoading(false);
		}
	};

	return {
		csrfHeader: token ? { [headerName]: token } : {},
		token,
		headerName,
		isLoading,
		error,
		refreshToken,
		isValid: !!token && !isLoading && !error,
	};
}


