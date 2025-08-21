"use client";

// Deutsch: Einfache MFA-Seite (TOTP-Eingabe) – Demo-Implementierung
// English: Simple MFA page (TOTP input) – demo implementation

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MFAPage() {
	const router = useRouter();
	const [code, setCode] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(false);

	const onSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError(null);
		try {
			const res = await fetch("/api/mfa/verify", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ code }),
			});
			const data = await res.json();
			if (res.ok && data?.success) {
				router.push("/dashboard");
			} else {
				setError(data?.error || "Ungültiger Code / Invalid code");
			}
		} catch (err) {
			setError("Fehler bei MFA / MFA error");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<main className="min-h-dvh flex items-center justify-center p-6">
			<div className="w-full max-w-md rounded-lg border p-6 space-y-4">
				<h1 className="text-xl font-semibold">MFA</h1>
				<p className="text-sm text-gray-500">Bitte TOTP-Code eingeben / Please enter TOTP code</p>
				<form onSubmit={onSubmit} className="space-y-3">
					<input
						type="text"
						inputMode="numeric"
						pattern="\\d{6}"
						className="w-full border rounded px-3 py-2"
						placeholder="123456"
						value={code}
						onChange={(e) => setCode(e.target.value)}
						aria-label="TOTP Code"
					/>
					<button className="w-full bg-black text-white rounded px-3 py-2" disabled={isLoading}>
						{isLoading ? "Prüfe... / Verifying..." : "Bestätigen / Verify"}
					</button>
					{error && <div className="text-sm text-red-600" role="alert">{error}</div>}
				</form>
			</div>
		</main>
	);
}



