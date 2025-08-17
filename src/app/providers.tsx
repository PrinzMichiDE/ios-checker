"use client";

// Deutsch: Globale Providers (Session, React Query, i18n)
// English: Global providers (session, React Query, i18n)

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { SessionProvider } from "next-auth/react";
import { NextIntlClientProvider } from "next-intl";
import de from "@/i18n/messages/de.json";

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
				</NextIntlClientProvider>
			</QueryClientProvider>
		</SessionProvider>
	);
}


