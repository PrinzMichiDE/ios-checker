"use client";

// Deutsch: Globale Providers (Session, React Query, i18n)
// English: Global providers (session, React Query, i18n)

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { SessionProvider } from "next-auth/react";
import { NextIntlClientProvider } from "next-intl";
import de from "@/i18n/messages/de.json";
import Script from "next/script";

type ProvidersProps = {
	children: React.ReactNode;
};

export function Providers({ children }: ProvidersProps) {
	const [queryClient] = useState(() => new QueryClient());
	return (
		<SessionProvider>
			<QueryClientProvider client={queryClient}>
				<NextIntlClientProvider 
					locale="de" 
					messages={de}
					timeZone="Europe/Berlin"
				>
					{children}
					{/* Deutsch/English: n8n Chat Widget Einbindung (optional, via Env) */}
					{process.env.NEXT_PUBLIC_N8N_CHAT_URL ? (
						<Script
							src={process.env.NEXT_PUBLIC_N8N_CHAT_URL}
							strategy="afterInteractive"
						/>
					) : null}
				</NextIntlClientProvider>
			</QueryClientProvider>
		</SessionProvider>
	);
}


